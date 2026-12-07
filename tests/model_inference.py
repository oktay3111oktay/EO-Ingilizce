"""Real browser worker model inference; only synthetic test phrases, never user recordings.
Transport, runtime and outputs are tested, not learner pronunciation accuracy."""
import os, json, math, wave, struct, subprocess, re, time
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
BASE=os.environ.get("APP_URL","http://127.0.0.1:8765/")
KIND=os.environ["MODEL_KIND"]
def speech(text,lang,tmp,name):
    path=Path(tmp)/(name+".wav")
    subprocess.run(["espeak-ng","-v",lang,"-s","135","-w",str(path),text],check=True)
    with wave.open(str(path),"rb") as w:
        assert w.getnchannels()==1 and w.getsampwidth()==2
        rate=w.getframerate()
        raw=w.readframes(w.getnframes())
        samples=struct.unpack("<"+"h"*(len(raw)//2),raw)
    n=int(len(samples)*16000/rate)
    out=[]
    for i in range(n):
        x=i*rate/16000
        j=min(int(x),len(samples)-1)
        k=min(j+1,len(samples)-1)
        out.append(((1-(x-j))*samples[j]+(x-j)*samples[k])/32768)
    return out
with sync_playwright() as p, TemporaryDirectory() as tmp:
    browser=p.chromium.launch(args=["--no-sandbox"])
    page=browser.new_page()
    page.goto(BASE)
    version=page.locator("meta[name=english-release]").get_attribute("content")
    requests=[]
    page.on("request",lambda req:requests.append((req.method,req.url)))
    script="""async ({url,requests})=>{
      const worker=new Worker(url,{type:'module'}); let serial=0;
      const send=payload=>new Promise((resolve,reject)=>{
        const id=++serial;
        const timer=setTimeout(()=>reject(Error('worker timeout')),300000);
        worker.onerror=e=>{clearTimeout(timer);reject(Error(e.message||'worker error'))};
        worker.onmessage=({data:d})=>{
          if(['progress','loading','working','status'].includes(d.type))return;
          if(d.id!==id)return;
          clearTimeout(timer);
          if(d.type==='error')reject(Error(d.message));else resolve(d);
        };
        const msg={...payload,id};
        if(msg.audio){msg.audio=new Float32Array(msg.audio);worker.postMessage(msg,[msg.audio.buffer]);}
        else worker.postMessage(msg);
      });
      try{
        const rows=[];
        for(const request of requests){rows.push(await send(request))}
        return rows;
      }finally{worker.terminate()}
    }"""
    if KIND in ("translate-tr","translate-en"):
        url="./src/translator-worker.js"
        lang=KIND[-2:]
        payload=[{"lang":lang,"text":"Merhaba, nasılsınız?" if lang=="tr" else "Hello, how are you?"},{"lang":lang,"text":"Mağazadaki soruşturmayı tamamladık." if lang=="tr" else "We completed the investigation."}]
    elif KIND=="chat":
        url="./src/local-chat-worker.js"
        payload=[{"type":"prepare"},{"type":"reply","messages":[{"role":"system","content":"You are an English tutor. Ask a short question about travel."},{"role":"user","content":"I like trains."}]}]
    elif KIND=="phoneme":
        url="./src/phoneme-worker.js"
        payload=[{"type":"prepare"},{"type":"recognize","audio":speech("ship","en-us",tmp,"ship")},{"type":"recognize","audio":speech("sheep","en-us",tmp,"sheep")}]
    elif KIND in ("mixed","mixed-small"):
        url="./src/whisper-worker.js?mode="+KIND
        audio=speech("Would have","en-us",tmp,"en1")+[0.0]*1600+speech("arasındaki farkı öğrenmek istiyorum","tr",tmp,"tr")+[0.0]*1600+speech("could have","en-us",tmp,"en2")
        audio2=speech("Should have","en-us",tmp,"en3")+[0.0]*1600+speech("ne anlama geliyor","tr",tmp,"tr2")
        payload=[{"type":"prepare"},{"type":"transcribe","audio":audio[:15*16000]},{"type":"transcribe","audio":audio2[:15*16000]}]
    else:
        assert KIND=="english"
        url="./src/whisper-worker.js?mode=en"
        payload=[{"type":"prepare"},{"type":"transcribe","audio":speech("I would have gone earlier.","en-us",tmp,"en")}]
    started=time.monotonic()
    result=page.evaluate(script,{"url":url,"requests":payload})
    print("Elapsed including model load:",round(time.monotonic()-started,2),"seconds")
    if KIND.startswith("translate-"):
        assert len(result)==2 and all(r.get("type")=="result" and r.get("text","").strip() for r in result),result
        assert all(r["text"].strip().lower()!=q["text"].strip().lower() for r,q in zip(result,payload)),result
    else:
        assert result[0]["type"]=="ready",result
        assert all(r.get("type")=="result" and r.get("text","").strip() for r in result[1:]),result
    assert not [(m,u) for m,u in requests if m not in ("GET","HEAD") and not u.startswith(BASE)],"unexpected external upload"
    print(json.dumps({"release":version,"model":KIND,"results":result,"external_uploads":0},ensure_ascii=False))
    if KIND=="english":
        print("English keyword check:",sum(w in result[1]["text"].lower() for w in ["would","have","gone","earlier"]),"/4")
    if KIND in ("mixed","mixed-small"):
        targets=[["would have","could have","fark"],["should have","anlam","geliyor"]]
        total=0
        for row,terms in zip(result[1:],targets):
            variants=[{"label":"Automatic","text":row["text"]}]+row.get("alternatives",[])
            counts=[]
            for v in variants:
                found=[w for w in terms if w in v["text"].lower()]
                counts.append(len(found))
                print("Mixed quality",v["label"],found)
            total+=max(counts)
        print("MIXED_BEST_VARIANT_TERMS",total,"/6 (synthetic; human selection needed)")
    if KIND=="phoneme":
        print("Distinct synthetic minimal-pair outputs:",result[1]["text"]!=result[2]["text"])
    print("PASS: actual browser model inference returned text; no human pronunciation or real mobile performance claim.")
    browser.close()

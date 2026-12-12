"""Isolated desktop and mobile route, permission, listening and worker cancellation tests.
No actual model download: a mock worker is used ONLY for UI-state tests."""
import os
from playwright.sync_api import sync_playwright, expect
BASE=os.environ.get("APP_URL","http://127.0.0.1:8765/")
ROUTES={"home":"Modes","legacy-vocab":"Previous vocabulary","coach":"Learning Coach","library":"Source Library","whatsapp":"WhatsApp import",
"vocab":"Vocabulary","engoo":"Engoo","grammar":"Grammar","reading":"Reading / Comprehension","writing":"Writing",
"listening":"Listening","speaking":"Speaking","pronunciation":"Pronunciation","live":"Live Conversation",
"business":"Business English","exam":"Exams","review":"Review","stats":"Progress","translator":"Translator","settings":"Settings","backup":"Backup"}
with sync_playwright() as p:
    browser=p.chromium.launch(args=["--no-sandbox"])
    for width,height in [(390,844),(1440,900)]:
        ctx=browser.new_context(viewport={"width":width,"height":height})
        page=ctx.new_page()
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.on("dialog",lambda d:d.accept())
        page.add_init_script("""const OriginalWorker=window.Worker;
        window.Worker=class {
          constructor(url,opts){if(!String(url).includes('local-chat-worker.js')&&!String(url).includes('translator-worker.js'))return new OriginalWorker(url,opts);this.translation=String(url).includes('translator-worker.js');this.dead=false;this.timers=[];}
          postMessage(d){const t=setTimeout(()=>{if(!this.dead)this.onmessage?.({data:{id:d.id,type:d.type==='prepare'?'ready':'result',text:this.translation?(d.lang==='tr'?'Mock English translation':'Mock Turkish translation'):'Mock reply for UI test only.'}})},d.type==='prepare'?30:1000);this.timers.push(t);}
          terminate(){this.dead=true;this.timers.forEach(clearTimeout);}
        };""")
        def route(name):
            page.goto(BASE+"#"+name)
            expect(page.locator("main")).to_have_attribute("data-page",name)
            expect(page.locator("main")).to_have_attribute("aria-label",ROUTES[name])
            expect(page.locator(".player")).to_have_count(0)
            expect(page.locator("#pause, #stop, #repeat, #selection")).to_have_count(0)
            assert page.evaluate("parseFloat(getComputedStyle(document.querySelector('main')).paddingBottom) < 80")
            if name == "home":
                expect(page.locator("main h1")).to_have_text("Modes")
                expect(page.locator(".mode-grid .mode-tile")).to_have_text(["Vocabulary","Engoo","Review","Translator","Live Conversation","Learning Coach"])
                expect(page.locator(".be-depts")).to_have_count(0)
                expect(page.locator(".mode-grid .premium-icon")).to_have_count(6)
                expect(page.locator(".mode-grid .mode-feature")).to_have_count(2)
                expect(page.locator('#nav a[href="#reading"], #nav a[href="#writing"], #nav a[href="#listening"], #nav a[href="#pronunciation"], #nav a[href="#business"], #nav a[href="#grammar"], #nav a[href="#speaking"], #nav a[href="#exam"]')).to_have_count(0)
                expect(page.locator('#nav a[href="#engoo"]')).to_have_count(1)
            elif name == "engoo":
                expect(page.locator(".engoo-panel a")).to_have_attribute("href","https://engoo.com/app/materials/en")
                expect(page.locator(".engoo-article")).to_have_count(26)
                expect(page.locator("#engooDepartment option")).to_have_count(23)
                expect(page.locator(".engoo-filters")).to_have_count(0)
                assert page.evaluate("document.querySelector('.engoo-article').getBoundingClientRect().bottom <= innerHeight"), "First Engoo article should be visible without scrolling"
                page.locator("#engooDepartment").select_option("audit")
                expect(page.locator(".engoo-article")).to_have_count(4)
                page.locator("#engooLevel").select_option("9")
                expect(page.locator(".engoo-article")).to_have_count(1)
                page.locator("#engooSearch").fill("nonexistent article")
                expect(page.locator(".engoo-article")).to_have_count(0)
                page.locator("#engooSearch").fill("")
                page.locator("#engooLevel").select_option("all")
                page.locator("#engooDepartment").select_option("all")
                expect(page.locator(".engoo-article")).to_have_count(26)
                expect(page.locator("main h1")).to_have_count(0)
                expect(page.locator("main .back-link")).to_be_visible()
            elif name == "vocab":
                expect(page.locator(".be-depts .be-dept")).to_have_count(22)
                expect(page.locator(".be-dept .premium-icon")).to_have_count(22)
                assert page.evaluate("""() => {const ids=[...document.querySelectorAll(\'.premium-icon [id]\')].map(x=>x.id);return new Set(ids).size===ids.length}""")
                expect(page.locator(".be-archive-link")).to_be_visible()
                expect(page.locator("main h1")).to_have_count(0)
                expect(page.locator("main .back-link")).to_be_visible()
            elif name in ("coach","review"):
                expect(page.locator("main h1")).to_have_text(ROUTES[name])
                expect(page.locator("main .back-link")).to_be_visible()
                if name == "review":
                    expect(page.locator(".review-folder")).to_have_count(3)
            else:
                expect(page.locator("main h1")).to_have_count(0)
                expect(page.locator("main .back-link")).to_be_visible()
        def click(action):
            page.locator('[data-act="'+action+'"]').first.click()
        for name in ROUTES:
            route(name)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"),(width,name,"overflow")
        route("settings")
        expect(page.locator("#deviceDiagnostics")).to_contain_text("Device readiness")
        expect(page.locator("#remoteASR")).not_to_be_checked()
        expect(page.locator("#remoteTTS")).not_to_be_checked()
        click("diagnostic-storage")
        expect(page.locator("#deviceStorage")).not_to_be_empty()
        route("library")
        page.locator("#manual").fill("audit - denetim\nstock - stok")
        click("manual-import")
        page.locator('[data-act="approve"]').first.wait_for()
        click("approve")
        page.locator('[data-act="approve"]').first.wait_for()
        click("approve")
        route("legacy-vocab")
        expect(page.locator("#vlist > article")).to_have_count(1)
        expect(page.locator("#vocabPosition")).to_have_text("1 / 2")
        # Pager must occupy its own normal-flow row, never the global overlay menu.
        assert page.evaluate("""() => {
          const p=document.querySelector('.vocab-pager'), card=document.querySelector('.vocab-focus'), image=card.querySelector('.card-visual'), content=card.querySelector('.vocab-content');
          const r=p.getBoundingClientRect(),c=card.getBoundingClientRect(),i=image.getBoundingClientRect(),d=content.getBoundingClientRect();
          return getComputedStyle(p).position==='static' && r.height>0 && r.height<90 && r.top>=i.bottom-1 && r.bottom<=d.top+1 && r.left>=c.left && r.right<=c.right+1;
        }"""), "Vocabulary pager overlays the card"
        expect(page.locator("#nav")).not_to_have_class("open")
        expect(page.locator("#vocabOptions")).to_have_count(0)
        expect(page.locator("#vlist .vocab-definition").first).to_be_visible()
        expect(page.locator("#vlist").get_by_text("English definition", exact=True)).to_have_count(0)
        expect(page.locator("#vlist .vocab-head [data-act='say']")).to_have_count(1)
        expect(page.locator("#vlist .vocab-content [data-act='say']")).to_have_count(0)
        expect(page.locator("#vlist").get_by_text("Content audit", exact=True)).to_have_count(0)
        expect(page.locator("#vlist").get_by_text("Edit card", exact=True)).to_have_count(0)
        expect(page.locator('[aria-label="Previous card"]')).to_be_disabled()
        first=page.locator("#vlist h2").inner_text()
        page.locator('[aria-label="Next card"]').click()
        expect(page.locator("#vocabPosition")).to_have_text("2 / 2")
        assert page.locator("#vlist h2").inner_text()!=first
        expect(page.locator('[aria-label="Next card"]')).to_be_disabled()
        page.locator('[aria-label="Previous card"]').click()
        expect(page.locator("#vlist h2")).to_have_text(first)
        expect(page.locator("#vlist .translation")).not_to_have_attribute("open","")
        page.locator("#vlist .translation summary").first.click()
        expect(page.locator("#vlist .translation").first).to_have_attribute("open","")
        expect(page.locator("#vlist .translation").first).to_have_attribute("open","")
        expect(page.locator("#modeNotes")).to_have_count(0)
        expect(page.locator("#vsearch")).to_have_count(0)
        route("exam")
        page.locator("#examMode").select_option("listening-en")
        click("exam-start")
        expect(page.locator("#freeAnswer")).to_be_disabled()
        expect(page.locator("#questionResult")).to_contain_text("Listen before answering")
        route("translator")
        expect(page.locator(".translator-title")).to_have_count(0)
        expect(page.locator(".translator-mic")).to_have_count(2)
        assert page.evaluate("Array.from(document.querySelectorAll('.translator-mic')).every(x=>x.getBoundingClientRect().bottom<=innerHeight)"), "Both microphones visible without scrolling"
        page.locator("#translate-tr").fill("Merhaba")
        expect(page.locator("#translate-en")).to_have_value("Mock English translation",timeout=10000)
        page.route("https://api.mymemory.translated.net/get?**", lambda r: r.fulfill(json={"responseStatus":200,"responseData":{"translatedText":"Mock online translation"}},headers={"Access-Control-Allow-Origin":"*"}))
        page.locator('[data-act="translator-engine"][data-val="online"]').click()
        expect(page.locator("#translate-en")).to_have_value("Mock online translation",timeout=10000)
        assert page.evaluate("localStorage.getItem('english-translation-engine')") == "online"
        page.locator('[data-act="translator-engine"][data-val="local"]').click()
        expect(page.locator("#translate-en")).to_have_value("Mock English translation",timeout=10000)
        page.locator("#translate-tr").fill("Yeni metin")
        page.locator('[data-act="translator-clear"][data-val="tr"]').click()
        page.wait_for_timeout(1500)
        expect(page.locator("#translate-en")).to_have_value("")
        expect(page.locator("#translate-tr")).to_have_value("")
        page.locator("#translate-en").fill("Hello")
        expect(page.locator("#translate-tr")).to_have_value("Mock Turkish translation",timeout=10000)
        page.locator('[data-act="translator-clear"][data-val="en"]').click()
        expect(page.locator("#translate-tr")).to_have_value("")
        expect(page.locator("#translate-en")).to_have_value("")
        route("live")
        expect(page.locator("#localChatPanel")).to_contain_text("Personal AI Tutor")
        expect(page.locator(".conversation-platform")).to_have_count(15)
        expect(page.locator("#localTutorAvatar svg")).to_be_visible()
        expect(page.locator("#localTutorEngine")).to_have_value("ai")
        expect(page.locator("#localTutorLiveFeedback")).to_be_visible()
        expect(page.locator('[data-act="personal-tutor-test-voice"]')).to_be_visible()
        expect(page.locator("#localTutorClock")).to_have_text("15:00")
        page.locator("#localTutorMinutes").select_option("5")
        expect(page.locator("#localTutorClock")).to_have_text("05:00")
        expect(page.locator('[data-act="personal-tutor-topic"]')).to_be_visible()
        expect(page.locator("#localChatInput")).not_to_be_visible()
        page.locator(".tutor-help summary").click()
        page.locator(".tutor-transcript summary").click()
        click("local-chat-prepare")
        expect(page.locator("#localChatStatus")).to_contain_text("Ready")
        page.locator("#localChatInput").fill("I enjoy English.")
        click("local-chat-send")
        expect(page.locator("#localChatStatus")).to_contain_text("Generating")
        click("local-chat-stop")
        expect(page.locator("#localChatStatus")).to_contain_text("stopped")
        expect(page.locator("#localChatInput")).to_have_value("I enjoy English.")
        click("local-chat-send")
        expect(page.locator("#localChatLog")).to_contain_text("Mock reply for UI test only.")
        click("local-chat-reset")
        expect(page.locator("#localChatLog")).to_be_empty()
        route("home")
        page.locator('.mode-tile[href="#vocab"]').click()
        expect(page.locator(".be-dept-count").first).to_have_text("0 / 200 known · 200 ready")
        page.locator('.be-dept[href="#department/audit"]').click()
        expect(page.locator(".be-word-head h2")).to_have_text("audit")
        expect(page.locator(".be-examples > ol > li")).to_have_count(3)
        expect(page.locator(".be-word-head [data-act='be-word-audio']")).to_have_count(1)
        expect(page.locator(".be-examples > ol [data-act='be-example-audio']")).to_have_count(3)
        page.evaluate("""()=>{window.__beSpoken=[];Object.defineProperty(window.speechSynthesis,'getVoices',{configurable:true,value:()=>[{lang:'en-US',localService:true,voiceURI:'test'}]});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(text){this.text=text}}});Object.defineProperty(window.speechSynthesis,'speak',{configurable:true,value:u=>{window.__beSpoken.push(u.text);setTimeout(()=>u.onend?.(),10)}});Object.defineProperty(window.speechSynthesis,'cancel',{configurable:true,value:()=>{}})}""")
        page.locator('[data-act="be-word-audio"]').click()
        page.wait_for_function("window.__beSpoken.length===1")
        assert page.evaluate("window.__beSpoken[0]")=="audit"
        page.locator(".be-examples > ol [data-act='be-example-audio']").first.click()
        page.wait_for_function("window.__beSpoken.length===2")
        assert page.evaluate("window.__beSpoken[1]")==page.locator(".be-examples > ol > li p").first.text_content()

        expect(page.locator(".player")).to_have_count(0)
        expect(page.locator(".be-progress")).to_contain_text("0 / 200 known")
        expect(page.locator(".be-extra")).to_be_disabled()
        click("be-rating")
        expect(page.locator(".be-word-head h2")).to_have_text("finding")
        page.reload()
        expect(page.locator(".be-word-head h2")).to_have_text("finding")
        page.goto(BASE+"#archive")
        expect(page.locator(".be-archive-word")).to_contain_text("audit")
        route("review")
        page.locator('[data-act="review-folder"][data-val="Vocabulary"]').click()
        expect(page.locator(".review-copy")).to_have_count(1)
        click("review-copy-delete")
        expect(page.locator(".review-copy")).to_have_count(0)
        page.reload()
        page.locator('[data-act="review-folder"][data-val="Vocabulary"]').click()
        expect(page.locator(".review-copy")).to_have_count(0)
        page.goto(BASE+"#archive")
        expect(page.locator(".be-archive-word")).to_contain_text("audit")
        page.locator(".be-archive-word").click()
        expect(page.locator(".be-word-head h2")).to_have_text("audit")
        page.locator('[data-act="be-rating"][data-val="audit-audit:50"]').click()
        expect(page.locator(".be-archive-word")).to_have_count(0)
        page.locator('[data-act="be-review-group"][data-val="all:50"]').click()
        expect(page.locator(".be-archive-word")).to_contain_text("audit")
        page.locator(".be-archive-word").click()
        page.locator('[data-act="be-rating"][data-val="audit-audit:0"]').click()
        page.locator('[data-act="be-review-group"][data-val="all:0"]').click()
        expect(page.locator(".be-archive-word")).to_contain_text("audit")
        page.locator(".be-archive-word").click()
        page.locator('[data-act="be-rating"][data-val="audit-audit:100"]').click()
        page.locator('[data-act="be-review-group"][data-val="all:100"]').click()
        expect(page.locator(".be-archive-word")).to_contain_text("audit")
        click("be-restore")
        expect(page.locator(".be-archive-word")).to_have_count(0)
        page.goto(BASE+"#department/audit")
        page.locator('[data-act="be-page"][data-val="-1"]').click()
        expect(page.locator(".be-word-head h2")).to_have_text("audit")
        assert not errors,errors
        print("PASS",width,"all 18 non-photo routes, permissions, listening gate, simulated worker cancellation")
        ctx.close()
    # Installed app cold launch must disregard an old shortcut's translator fragment.
    ctx=browser.new_context(viewport={"width":390,"height":844})
    page=ctx.new_page()
    page.add_init_script("""const nativeMatch=window.matchMedia.bind(window);window.matchMedia=q=>q==='(display-mode: standalone)'?{matches:true,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}}:nativeMatch(q);""")
    page.goto(BASE+"#translator")
    expect(page.locator("main")).to_have_attribute("data-page","home")
    page.locator('.mode-tile[href="#translator"]').click()
    expect(page.locator("main")).to_have_attribute("data-page","translator")
    page.reload()
    expect(page.locator("main")).to_have_attribute("data-page","home")
    ctx.close()
    # A launcher URL also opens home in a regular browser.
    ctx=browser.new_context()
    page=ctx.new_page()
    page.goto(BASE+"?launch=home#translator")
    expect(page.locator("main")).to_have_attribute("data-page","home")
    ctx.close()
    # Two visually distinct mobile photos, new batch, tap to save and persistence.
    ctx=browser.new_context(viewport={"width":390,"height":844})
    page=ctx.new_page()
    dialogs=[]
    page.on("dialog",lambda d:(dialogs.append(d.message),d.dismiss()))
    import base64, random, struct, zlib
    def photo_png(n):
        rng=random.Random(n)
        values=[[rng.randrange(20,235) for _ in range(9)] for _ in range(8)]
        raw=b"".join(b"\x00"+bytes(v for x in range(90) for v in [values[y//10][x//10]]*3) for y in range(80))
        def chunk(name,data):
            return struct.pack(">I",len(data))+name+data+struct.pack(">I",zlib.crc32(name+data)&0xffffffff)
        return b"\x89PNG\r\n\x1a\n"+chunk(b"IHDR",struct.pack(">IIBBBBB",90,80,8,2,0,0,0))+chunk(b"IDAT",zlib.compress(raw))+chunk(b"IEND",b"")
    png=photo_png(99)
    legacy_requests=[]
    page.route("https://api.openverse.org/v1/images/?*",lambda r:(legacy_requests.append(r.request.url),r.abort()))
    page.route("https://commons.wikimedia.org/w/api.php?*",lambda r:(legacy_requests.append(r.request.url),r.abort()))
    page.goto(BASE+"#vocab")
    expect(page.locator('[data-act="be-photo-batch"]')).to_have_count(0)
    page.evaluate("""async data=>{const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('erkan-ingilizce-independent-v1',1);r.onsuccess=()=>resolve(r.result);r.onerror=reject});await new Promise((resolve,reject)=>{const t=db.transaction('state','readwrite'),store=t.objectStore('state'),r=store.get('app');r.onsuccess=()=>{const state=r.result;state.businessLearning={ratings:{},extra:{},cursor:{},photos:{'audit-audit':{kind:'photo',encoding:'raster',description:'Old photo',source:'Old credit',data}}};store.put(state,'app')};t.oncomplete=resolve;t.onerror=reject});db.close()}""","data:image/png;base64,"+base64.b64encode(png).decode())
    page.goto(BASE+"#department/audit")
    page.reload()
    expect(page.locator(".be-photo-image img")).to_have_attribute("alt","Old photo")
    expect(page.locator("#bePhoto figcaption")).to_have_count(0)
    expect(page.locator('[data-act="be-photo-search"]')).to_have_count(0)
    expect(page.locator('.be-stock-sources a[href="https://www.pexels.com/search/audit/"]')).to_be_visible()
    expect(page.locator('.be-stock-sources a[href="https://pixabay.com/photos/search/audit/"]')).to_be_visible()
    expect(page.locator('.be-stock-sources a[href="https://unsplash.com/s/photos/audit"]')).to_be_visible()
    expect(page.locator("#beStockFile")).to_be_visible()
    pexels_rows=[{"alt":"Pexels audit sample "+str(n),"src":{"medium":"https://images.pexels.com/photos/"+str(n)+"/sample.jpeg"},"url":"https://www.pexels.com/photo/sample-"+str(n)+"/","photographer":"Test photographer","photographer_url":"https://www.pexels.com/@test/"} for n in range(20,24)]
    def pexels_route(r):
        headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization","Access-Control-Allow-Methods":"GET, OPTIONS"}
        if r.request.method=="OPTIONS":
            return r.fulfill(status=204,headers=headers)
        assert r.request.headers.get("authorization")=="test-only-key"
        return r.fulfill(json={"photos":pexels_rows},headers=headers)
    page.route("https://api.pexels.com/v1/search?*",pexels_route)
    page.route("https://images.pexels.com/photos/*/sample.jpeg",lambda r:r.fulfill(body=photo_png(int(r.request.url.split("/")[-2])),content_type="image/png",headers={"Access-Control-Allow-Origin":"*"}))
    page.locator(".be-stock-api summary").click()
    expect(page.locator("#bePexelsKey")).to_be_visible()
    expect(page.locator("#bePexelsRemember")).to_be_checked()
    page.locator("#bePexelsKey").fill("test-only-key")
    page.locator('[data-act="be-pexels-search"]').click()
    expect(page.locator(".be-photo-choice")).to_have_count(2,timeout=60000)
    selected=page.locator(".be-photo-choice img").first.get_attribute("alt")
    page.locator(".be-photo-choice").first.click()
    expect(page.locator(".be-photo-image img")).to_have_attribute("alt",selected)
    expect(page.locator(".be-pexels-credit")).to_contain_text("Pexels")
    expect(page.locator("#beStockCredit")).to_have_count(0)
    page.locator("#beStockFile").set_input_files({"name":"48378.png","mimeType":"image/png","buffer":photo_png(97)})
    page.locator('[data-act="be-photo-upload"]').click()
    expect(page.locator(".be-photo-image img")).to_have_attribute("alt","audit")
    expect(page.locator(".be-photo-choice")).to_have_count(0)
    page.reload()
    expect(page.locator(".be-photo-image img")).to_have_attribute("alt","audit")
    expect(page.locator('[data-act="be-pexels-open"]')).to_be_visible()
    assert page.evaluate("localStorage.getItem('be-pexels-device-key-v1')")=="test-only-key"
    page.locator(".be-stock-api summary").click()
    expect(page.locator(".be-stock-api")).to_contain_text("Remembered on this device")
    page.locator('[data-act="be-pexels-disconnect"]').click()
    assert page.evaluate("localStorage.getItem('be-pexels-device-key-v1')") is None
    page.reload()
    expect(page.locator('[data-act="be-pexels-open"]')).to_have_count(0)
    page.locator('[data-act="be-enlarge"]').click()
    expect(page.locator(".visual-dialog small")).to_contain_text("User-supplied photo")
    expect(page.locator(".visual-dialog small")).to_contain_text("48378.png")
    page.locator(".visual-dialog button").click()
    assert not legacy_requests,legacy_requests
    assert not dialogs,dialogs
    ctx.close()
    # Synthetic microphone stream exercises actual recording and PCM conversion; inference is mocked.
    ctx=browser.new_context(viewport={"width":390,"height":844})
    page=ctx.new_page()
    page.on("dialog",lambda d:d.accept())
    page.add_init_script("""const original=window.Worker;
    window.Worker=class{
      constructor(url,opts){if(!String(url).includes('whisper-worker.js'))return new original(url,opts);}
      postMessage(d){setTimeout(()=>this.onmessage?.({data:{type:'progress',file:'test.onnx',percent:50}}),20);
      setTimeout(()=>this.onmessage?.({data:{type:'result',id:d.id,text:'Would have ne demek',alternatives:[{label:'Automatic language detection',text:'What does would have mean?'}]}}),600)}
      terminate(){}
    };
    navigator.mediaDevices.getUserMedia=async()=>{const ac=new AudioContext();await ac.resume();const o=ac.createOscillator(),g=ac.createGain(),dest=ac.createMediaStreamDestination();g.gain.value=.04;o.connect(g);g.connect(dest);o.start();window.__testAudio=[ac,o];return dest.stream};
    """)
    page.goto(BASE+"#coach")
    page.locator(".quick-speech-options summary").click()
    page.locator('[data-act="quick-model"][data-val="mixed"]').click()
    mic=page.locator('[data-act="quick-voice"][data-val="main"]')
    mic.click()
    expect(page.locator("#quickStatus-main")).to_contain_text("Listening")
    page.wait_for_timeout(800)
    mic.click()
    expect(page.locator("#quickStatus-main")).to_contain_text("Downloading speech model",timeout=10000)
    expect(page.locator("#problem")).to_have_value("Would have ne demek",timeout=10000)
    expect(mic).to_have_attribute("aria-label","Speak Turkish and English")
    expect(page.locator('[data-act="quick-clear"]')).to_have_count(0)
    expect(page.locator("#quickSpeechChoices-main")).to_have_count(0)
    expect(page.locator(".quick-suspect")).to_have_count(0)
    page.locator("#problem").fill("Could have, should have ve might have hangi durumlarda kullanılıyor? Bana business English ile ilgili üç örnek verir misin?")
    page.locator('[data-act="quick-send"][data-val="main"]').click()
    expect(page.locator(".quick-topic h2")).to_have_text(["Learning overview — All relevant forms","Could have + V3","Should have + V3","Might have + V3"])
    assert page.locator(".quick-topic").first.locator(".quick-example").count()>=6
    expect(page.locator(".quick-example").first).to_contain_text("We could have avoided the loss with better controls.")
    ctx.close()
    # Browser recognition uses an explicit consent choice; simulated browser service.
    ctx=browser.new_context(viewport={"width":390,"height":844})
    page=ctx.new_page()
    consent_prompts=[]
    def accept_speech(d):
        consent_prompts.append(d.message)
        d.accept()
    page.on("dialog",accept_speech)
    page.add_init_script("""window.SpeechRecognition=class{
      start(){window.__speechLanguage=this.lang;this.onstart?.();setTimeout(()=>{const segment=[{transcript:'buld have ve coult ev arasındaki farkı anlamıyorum',confidence:.9}];segment.isFinal=true;this.onresult?.({results:[segment]});this.onend?.()},100)}
      stop(){this.onend?.()}
    }""")
    page.goto(BASE+"#coach")
    page.locator(".quick-speech-options summary").click()
    page.locator('[data-act="quick-model"][data-val="phone-tr"]').click()
    assert page.evaluate("localStorage.getItem('english-coach-browser-consent')")=="yes"
    page.locator('[data-act="quick-voice"][data-val="main"]').click()
    expect(page.locator("#problem")).to_have_value("buld have ve coult ev arasındaki farkı anlamıyorum",timeout=10000)
    expect(page.locator(".quick-suspect")).to_have_count(2)
    expect(page.locator("#quickSpeechChoices-main")).to_have_count(0)
    expect(page.locator(".quick-send")).to_have_text("OK")
    expect(page.locator(".quick-topic")).to_have_count(0)
    page.locator(".quick-suspect").first.click()
    assert page.locator("#problem").evaluate("(el)=>el.value.slice(el.selectionStart,el.selectionEnd)")=="buld have"
    page.locator("#problem").fill("Could have ve should have arasındaki farkı anlamıyorum.")
    expect(page.locator(".quick-suspect")).to_have_count(0)
    page.locator("#problem").press("Enter")
    expect(page.locator(".quick-topic h2")).to_have_text(["Learning overview — All relevant forms","Could have + V3","Should have + V3"])
    assert page.evaluate("window.__speechLanguage")=="tr-TR"
    expect(page.locator('[data-act="quick-send"][data-val="main"]')).to_have_attribute("aria-label","Send")
    # Reload with localStorage permission missing; the separate device database must restore consent.
    page.wait_for_function("""()=>new Promise(resolve=>{const req=indexedDB.open('erkan-ingilizce-independent-v1',1);req.onsuccess=()=>{const db=req.result;const get=db.transaction('state').objectStore('state').get('coach-speech-consent');get.onsuccess=()=>{db.close();resolve(get.result===true)}}})""")
    assert len(consent_prompts)==1
    page.evaluate("localStorage.removeItem('english-coach-browser-consent')")
    page.reload()
    expect(page.locator("#problem")).to_be_visible()
    page.locator('[data-act="quick-voice"][data-val="main"]').click()
    expect(page.locator(".quick-suspect")).to_have_count(2)
    assert len(consent_prompts)==1
    page.locator(".quick-speech-options summary").click()
    page.locator('[data-act="quick-revoke-consent"]').click()
    expect(page.locator('[data-act="quick-model"][data-val="mixed"]')).to_have_class("primary")
    ctx.close()
    browser.close()

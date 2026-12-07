export function speechSegments(audio,rate=16000){
 if(!(audio instanceof Float32Array)||audio.length<rate*.25)return [];
 const step=Math.round(rate*.02),rms=[];
 for(let i=0;i<audio.length;i+=step){let sum=0,n=Math.min(step,audio.length-i);for(let j=0;j<n;j++)sum+=audio[i+j]**2;rms.push(Math.sqrt(sum/n))}
 const peak=Math.max(...rms);if(peak<.002)return [];
 const gate=Math.max(.002,peak*.045),regions=[];let first=-1,last=-1;
 for(let i=0;i<rms.length;i++){if(rms[i]<gate)continue;if(first<0){first=i;last=i;continue}if(i-last>=12){regions.push([first,last]);first=i}last=i}
 if(first>=0)regions.push([first,last]);
 // Merge short fragments; avoid splitting words on a brief closure.
 const merged=[];for(const [a,b] of regions){const prev=merged.at(-1);if(prev&&(b-a<15||prev[1]-prev[0]<15))prev[1]=b;else merged.push([a,b])}
 if(merged.length<2||merged.length>5)return [];
 return merged.map(([a,b])=>audio.slice(Math.max(0,(a-4)*step),Math.min(audio.length,(b+5)*step)));
}
export function phonemeAlignment(expected,observed){
 const normalize=x=>String(x).normalize('NFC').replace(/[ːˑˈˌ]/g,'').replace(/ɡ/g,'g').replace(/ɹ/g,'r').replace(/\u0361/g,'');
 const a=expected.filter(x=>x!=='|'),b=observed.filter(x=>x!=='|');
 if(!a.length||!b.length||a.length>64||b.length>128)return [];
 const d=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
 for(let i=0;i<=a.length;i++)d[i][0]=i;for(let j=0;j<=b.length;j++)d[0][j]=j;
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+Number(normalize(a[i-1])!==normalize(b[j-1])));
 let i=a.length,j=b.length,out=[];
 while(i||j){if(i&&j&&d[i][j]===d[i-1][j-1]+Number(normalize(a[i-1])!==normalize(b[j-1]))){out.push({expected:a[i-1],observed:b[j-1],type:normalize(a[i-1])===normalize(b[j-1])?'similar':'different'});i--;j--}else if(i&&d[i][j]===d[i-1][j]+1){out.push({expected:a[--i],observed:'',type:'missing'})}else{out.push({expected:'',observed:b[--j],type:'extra'})}}
 return out.reverse();
}
export const referencePhones={
 ship:['ʃ','ɪ','p'],sheep:['ʃ','iː','p'],bit:['b','ɪ','t'],beat:['b','iː','t'],full:['f','ʊ','l'],fool:['f','uː','l'],fan:['f','æ','n'],van:['v','æ','n'],thin:['θ','ɪ','n'],then:['ð','ɛ','n'],sip:['s','ɪ','p'],zip:['z','ɪ','p'],cap:['k','æ','p'],cab:['k','æ','b'],light:['l','aɪ','t'],right:['ɹ','aɪ','t']
};
// Energy nuclei are only candidates, not aligned phonetic syllables.
export function syllableEvidence(audio,expectedCount,pitchPoints=[],rate=16000){
 if(!(audio instanceof Float32Array)||audio.length<rate*.25||expectedCount<2||expectedCount>8)return null;
 const step=Math.round(rate*.02),energy=[];
 for(let i=0;i<audio.length;i+=step){let s=0,n=Math.min(step,audio.length-i);for(let j=0;j<n;j++)s+=audio[i+j]**2;energy.push(Math.sqrt(s/n))}
 const smooth=energy.map((_,i)=>{let s=0,n=0;for(let j=Math.max(0,i-2);j<=Math.min(i+2,energy.length-1);j++){s+=energy[j];n++}return s/n});
 const peak=Math.max(...smooth);if(peak<.006)return null;
 const candidates=[];for(let i=2;i<smooth.length-2;i++){if(smooth[i]<peak*.19||smooth[i]<smooth[i-1]||smooth[i]<=smooth[i+1])continue;candidates.push(i)}
 const selected=[];for(const i of candidates.sort((a,b)=>smooth[b]-smooth[a]))if(selected.every(j=>Math.abs(i-j)>=7))selected.push(i);
 selected.sort((a,b)=>a-b);if(selected.length!==expectedCount)return null;
 const cuts=[smooth.findIndex(v=>v>=peak*.08)];
 for(let i=1;i<selected.length;i++){let k=selected[i-1];for(let j=k+1;j<=selected[i];j++)if(smooth[j]<smooth[k])k=j;cuts.push(k)}
 let end=smooth.length-1;while(end>0&&smooth[end]<peak*.08)end--;cuts.push(end+1);
 const rows=selected.map((p,i)=>{const a=cuts[i],b=cuts[i+1],values=pitchPoints.filter(x=>x.time>=a*.02&&x.time<b*.02).map(x=>x.hz).sort((x,y)=>x-y);return {duration:Math.round((b-a)*20),relativeEnergy:Math.round(smooth[p]/peak*100),pitch:values.length?values[Math.floor(values.length/2)]:null}});
 return rows.every(x=>x.duration>=60)?rows:null;
}

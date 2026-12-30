/* Build only the previously public recap data, not raw form replies.
 * Input: Google Sheets unformatted A:C rows (timestamp serial, ID, event),
 * published lit P:T rows, and the current public index.html.
 * No names, raw event strings, credentials, or anonymous sender IDs in output. */
function buildRecap2026(raw, netRows, html, boundary = Date.parse("2027-01-01T00:00:00+08:00")) {
 const DAY=86400000, hex=x=>/^[0-9a-f]{12}$/.test(x), types=/^[a-z]+$/, cutoff=Date.parse("2027-01-01T00:00:00+08:00"), START=Date.parse("2026-12-18T15:04:00+08:00");
 const obj=()=>Object.create(null), visits=obj(), hr=obj(), rec=[], fs=obj(), gl=obj(), games=obj(), best=obj(), scoreN=obj(), hi=obj(), bSteps=obj(), gHours=obj(), first=obj();
 const day=t=>new Date(t+8*3600000).toISOString().slice(0,10), clock=t=>new Date(t+8*3600000).toISOString().replace("T"," ").slice(0,16), short=t=>clock(t).slice(5).replace(/[- :]/g,"");
 const gift=[], opens=[], dayScores=[], pendingRec=[], dataRows=[];let globalBest=0;
 for (const r of raw) {const [serial,id0,event0]=r; if(typeof serial!=="number" || !Number.isFinite(serial)) continue;
 const t=Math.round((serial-25569)*DAY)-8*3600000,id=String(id0||""),ev=String(event0||"");if(t>=boundary||!hex(id)||!ev)continue; dataRows.push({id,ev,t});
 const actor=ev.match(/^(?:g\|[a-z]+|v)\|([0-9a-f]{12})/),act=actor?actor[1]:id;
 (visits[act]??=new Set()).add(day(t)); if(ev==="enter"||ev==="open")first[id]=first[id]===undefined?day(t):first[id]<day(t)?first[id]:day(t);
 const g=ev.match(/^g\|([a-z]+)\|([0-9a-f]*)(?:\|[^|]*)*\|([01])$/);
 if(g&&types.test(g[1]))gift.push({t:clock(t),to:id,type:g[1],from:g[3]==="1"?"":g[2]});
 const o=ev.match(/^o\|([a-z]+)/);if(o)opens.push({t:Math.floor(t/60000)*60000,id,type:o[1]});
 const p=ev.startsWith("p|"), sc=ev.startsWith("s|"), played=(p&&t>=START)||(sc&&t<START);
 if(played){games[id]=(games[id]||0)+1;const h=+clock(t).slice(11,13),key=short(t).slice(0,6);hr[h]=(hr[h]||0)+1; const g= gHours[id]??=obj();g[key]=(g[key]||0)+1;}
 if(sc){const key=id+"|"+day(t);scoreN[key]=(scoreN[key]||0)+1; const v=Number(ev.slice(2,11));
 if(!Number.isInteger(v)||v<=0||v>30000||v%5)continue;
 if(scoreN[key]<=60)best[id]=Math.max(best[id]||0,v);
 if(fs[id]===undefined)fs[id]=v;if(v>globalBest){globalBest=v;rec.push({t:Math.floor(t/60000)*60000,id,s:v});}
 if(t>=Date.parse(day(boundary-1)+"T00:00:00+08:00")-2*DAY)dayScores.push({t:Math.floor(t/60000)*60000,id,s:v});
 pendingRec.push({id,t,s:v});
 }}
 pendingRec.sort((a,b)=>a.t-b.t).forEach(({id,t,s})=>{if(s>(hi[id]||0)){hi[id]=s;(bSteps[id]??=[]).push(short(t)+"x"+s);}});
 const vd=obj(); for(const id of Object.keys(visits))vd[id]={f:first[id]||"",d:visits[id].size,p:games[id]||0};
 for(const id of Object.keys(gHours)){gl[id]=[Object.entries(gHours[id]).sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>k+"x"+v).join(" "),(bSteps[id]||[]).join(" ")];}
 const cols=JSON.parse(html.match(/const COL\s*=\s*(\{[^}]*\})/)[1]), pText=html.match(/const PEOPLE=\[([\s\S]*?)\n\];/)[1].replace(/COL\["([^"]+)"\]/g,(_,k)=>JSON.stringify(cols[k])).replace(/,\s*$/,""), staticPeople=JSON.parse("["+pText+"]");
 const actPending=new Set(JSON.parse(html.match(/ACT_PENDING=new Set\((\[[^\]]*\])\)/)[1]));
 const selected=(p,id=p.id)=>({id,acc:p.acc,weather:p.weather,act:p.act,pet:p.pet,wish:p.wish});
 const roster=staticPeople.filter(p=>!actPending.has(p.id)||(first[p.id]&&first[p.id]<="2026-12-28")).map(p=>selected(p));
 const ids=new Set(roster.map(p=>p.id));const known=new Set(dataRows.filter(r=>r.ev.startsWith("n|")).map(r=>r.id));
 for(const r of netRows){const id=String(r[0]||"");if(!hex(id)||ids.has(id)||!known.has(id)||String(r[3]||"").trim())continue;
 let p;try{p=JSON.parse(String(r[4]||""));}catch(e){continue;}if(!p.tag)continue;
 const opts={weather:["sun","rainbow","snow","storm","fog"],act:["sleep","book","game","food","travel","tv"],pet:["cat","dog","bunny","penguin","snowman","self"],wish:["luck","money","love","health","adventure","rest","study"]};
 const pick=(k,d)=>opts[k].includes(p[k])?p[k]:d;
 roster.push(selected({acc:Object.values(cols).includes(p.acc)?p.acc:cols["藍"],weather:pick("weather","snow"),act:pick("act","sleep"),pet:pick("pet","cat"),wish:pick("wish","luck")},id));ids.add(id);}
 const board=Object.entries(best).filter(([id])=>ids.has(id)).map(([id,s])=>({id,s})).sort((a,b)=>b.s-a.s||a.id.localeCompare(b.id));
 return {version:1,cutoff,boundary,roster,board,data:{gifts:gift,opens,vd,hr,rec,fs,gl,day:dayScores}};
}


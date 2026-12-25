{
const B=window.BSS,$=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ul=a=>a&&a.length?`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
const RAR={Common:'#d69a5b',Rare:'#eceff1',Epic:'#ffd84a',Legendary:'#7fdcf5',Mythic:'#c69bf5',Event:'#93e07c'};
const RN=Object.keys(RAR);
const S={view:'home',q:{},f:{rarity:'All',color:'All',field:'All',gear:'Tool',stickers:'All',mk:'All',msort:'Price',az:'All',ctype:'All',vtopic:'All',vsort:'Newest',lsort:'Rarity',bsort:'Most expensive first'},hive:'Blue',build:{Blue:0,Red:0,White:0},vicious:false,easy:false,early:false,berries:100,hours:12,ch:{},fill:5,pen:'diamond',plan:null,from:'',own:null,line:'black-bear',lvl:1,gift:false,plv:null,pmode:'bee',pgift:false,wq:'Bead Lizard',wp:3,art:'sprout'};
/* full articles: B.aidx is slug: [title, kind, file, removed], B.ared is any other name: slug */
const ASL={};for(const k in B.aidx)ASL[B.aidx[k][0].toLowerCase()]=k;const artOf=n=>{const l=String(n).toLowerCase();return ASL[l]||B.ared[l]||ASL[l+'s']||''};
const MK={};let MKN=0;for(const[c,a]of B.mk)for(const x of a){MK[x[6]||x[0]]=x;MKN++}
const dm=d=>d<0?'':d+' of 5';
const link=n=>`<button class="lk" data-card="${esc(n)}">${ic(assetKey(n))}${esc(n)}</button>`;
const has=(id,...t)=>{const q=(S.q[id]||'').toLowerCase().trim();return !q||t.join(' ').toLowerCase().includes(q)};
const big=n=>n>=1e12?n/1e12+' trillion':n>=1e9?n/1e9+' billion':n>=1e6?n/1e6+' million':n.toLocaleString('en');

/* pictures: game art in sprite sheets (art/*.webp, indexed by data/art.js) */
const A=B.art,PRE=['','face:','npc:','tok:','nectar:','field:','st:'];
const assetKey=n=>{const p=PRE.find(p=>A.i[p+n]);return p===undefined?'':p+n};
const ic=(k,c='')=>{const e=A.i[k];if(!e)return'';const[s,n]=e,[C,R]=A.sheets[s];return`<i class="ic ${s} ${c}${k==='Quest'?' ol':''}" style="background-image:url(art/${s}.webp);background-size:${C*100}% ${R*100}%;background-position:${C>1?n%C/(C-1)*100:0}% ${R>1?(n/C|0)/(R-1)*100:0}%"></i>`};
const NAMES={};for(const k in A.i){const[,p,n]=k.match(/^(gface:|face:|npc:|tok:|nectar:|field:|st:)?(.*)$/);if(p==='st:')continue;if(p==='gface:'){const g='gifted '+n.toLowerCase();NAMES[g]=NAMES[g.replace(/ bee$/,'')]=k;continue}for(const x of [n,p==='face:'&&n.replace(/ Bee$/,''),p==='field:'&&n.replace(/ (Field|Patch|Forest)$/,'')])if(x&&!(x.toLowerCase() in NAMES))NAMES[x.toLowerCase()]=k}
Object.assign(NAMES,{'red clay':'Red Clay Planter','blue clay':'Blue Clay Planter','supreme star':'Silver Star Amulet','supreme cog':'Supreme Cog Amulet','robo bear':'npc:Robo Bear','loaded die':'Loaded Dice','x-flame':'tok:Flame Fuel','super smoothies':'Super Smoothie','red and blue extract':'Red Extract','soft and hard wax':'Soft Wax','caustic and swirled wax':'Caustic Wax','stick bug challenge':'Stick Bug','ant challenge':'Giant Ant','tokens':'tok:Token Link','coconuts':'Coconut','nectar vials':'Nectar Shower Vial'});
const RX=new RegExp('\\b('+Object.keys(NAMES).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?:s|es)?\\b','i');
/* the first game thing a piece of text mentions */
const spot=(t,c)=>{const m=RX.exec(t);return m?ic(NAMES[m[1].toLowerCase()],c):''};
const pic=(f,c='')=>`<img class="${c}" src="art/${f}.webp" alt="" loading="lazy" decoding="async">`;
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-');
/* g: the gifted version, with the game's own gifted model and face */
const bee=(n,g)=>pic('bee-'+slug(n.replace(/ Bee$/,''))+(g?'-g':''),'bm');
const face=(n,g)=>ic((g?'gface:':'face:')+n);
const RB=Object.fromEntries(B.bees.map(b=>[b.n.split(' ')[0].toLowerCase(),b]));
/* honeycomb: cells are [column, half-row from the top, bee key, gifted] */
const comb=(cells,u,o={})=>{const c=Math.max(...cells.map(k=>k[0]))+1,r=Math.max(...cells.map(k=>k[1]))+2;return`<div class="cells" style="--u:${u};--c:${c};--r:${r}">${cells.map(([x,y,k,g])=>{const b=RB[k],n=b?b.n:'Your choice',t=o.names?`<b>${esc(n.replace(/ Bee$/,''))}</b>`:'';return`<${b&&!o.names&&!o.plain?`button data-card="${esc(n)}" aria-label="${g?'Gifted ':''}${esc(n)}"`:'span'} class="cell${g?' g':''}" title="${g?'Gifted ':''}${esc(n)}" style="--x:${x};--y:${y};--s:${b?RAR[b.r]:'var(--line)'}">${b?`<span class="in">${face(b.n,g)}</span>`:''}${t}</${b&&!o.names&&!o.plain?'button':'span'}>`}).join('')}</div>`};
const hiveOf=k=>B.hives[k].split(',').map(x=>{const[a,n]=x.split('*');return[a,+(n||1)]});
const hiveComb=(k,g)=>{const f=hiveOf(k).flatMap(([a,n])=>Array(n).fill(a));return comb(f.map((a,i)=>{const x=i/5|0;return[x,2*(i%5)+(x%2),a,g]}),'calc(100cqw / 7.75)')};
const hex=(b,g)=>`<button class="hex${g?' g':''}" style="--s:${RAR[b.r]}" data-card="${esc(b.n)}"${g?` aria-label="Gifted ${esc(b.n)}, ${esc(b.r)}"`:''}>${bee(b.n,g)}<b>${esc(b.n)}</b><small>${esc(b.r)}</small></button>`;
const photo=(f,c)=>pic('field-'+slug(f.n),'photo '+(c||''));

/* what a bee does at a level: +5% gather, +10% convert, +5% energy, +3% speed per level above 1. Gifted is x1.5 */
const f1=n=>(Math.round(n*10)/10).toLocaleString('en');
const work=(b,l,g)=>{const t=b.st.join(' '),q=/Collects ([\d.]+) pollen in ([\d.]+)/i.exec(t),h=/Makes ([\d.]+) honey in ([\d.]+)/i.exec(t),n=l-1,k=g?1.5:1,ga=q[1]*(1+.05*n)*k,co=h[1]*(1+.1*n)*k;return{ga,gt:+q[2],gs:ga/q[2],co,ct:+h[2],cs:co/h[2],en:isNaN(b.e)?0:b.e*(1+.05*n),sp:b.s*(1+.03*n),at:b.a*k}};
const BOND=B.misc.bond.map(x=>+x[1].replace(/,/g,'')),upto=(a,b)=>BOND.slice(a,b).reduce((t,x)=>t+x*1e3,0);
const lvOpt=(n,v)=>Array.from({length:n},(_,i)=>`<option${i+1===+v?' selected':''}>${i+1}</option>`).join('');
const lvlBar=(id,l,g)=>`<div class="lvl"><label for="${id}">Bee level</label><select id="${id}">${lvOpt(25,l)}</select><label class="ck"><input type="checkbox" id="${id}-g"${g?' checked':''}> Gifted</label></div>`;
const lvlOn=(id,then)=>{const e=$(id),g=$(id+'-g');e.oninput=()=>{S.lvl=+e.value;then()};g.onchange=()=>{S.gift=g.checked;then()}};

/* small builders */
const NOPIC=/^(t-wx|t-lvst|t-pg[nalows]|t-bp|t-bpb|t-lb|t-values|t-pnlv|tb-waxdo|t-old|t-tprice|t-lvl|t-lvlsum|t-robo|t-puff|t-bond|t-slots|t-swaps|bd|tb-(upg|mach|world|earlyred|report|macset|macros|gifts|rj|polar|tsrc|stickp|stars|rbcq|rbcb|rbcu|rbcstop|newbee|favor|waxo|ssa|switch|rounds|nsetup|cstart|altplan|altcost|altchick))/;
/* planter tables show the planter, not the field or bee in its name */
const PLT=/^tb-(planters|nmat|waxp|nstop|nfirst|ncycle|nend|seq|nfast)$/,PLN=/Plastic|Candy|Red Clay|Blue Clay|Tacky|Pesticide|Heat-Treated|Hydroponic|Petal|Festive|Ticket|Sticker|Planter Of Plenty/;
const pot=t=>{const m=PLN.exec(t);return m?ic(m[0]==='Planter Of Plenty'?'The '+m[0]:m[0]+' Planter'):spot(t)};
const table=(id,head,rows)=>{$(id).innerHTML=`<thead><tr>${head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>{const h=c&&c.html!==undefined?c.html:esc(c),p=!i&&!NOPIC.test(id)&&!/class="ic/.test(h)?(PLT.test(id)?pot:spot)(h.replace(/<[^>]*>/g,' ')+(id==='tb-drives'?' Drive':'')):'';return`<td data-l="${esc(head[i])}">${p?`<div class="wi">${p}<span>${h}</span></div>`:h}</td>`}).join('')}</tr>`).join('')}</tbody>`};
const H=html=>({html});
const cards=(id,a)=>{$(id).innerHTML=a.map(([n,p,x=''])=>{const i=ic(assetKey(n));return`<article${i?' class="has"':''}>${i?`<span class="slot">${i}</span>`:''}<div><h3>${esc(n)}</h3><p>${esc(p)}</p>${x}</div></article>`}).join('')||'<p>Nothing matches. Try a shorter word.</p>'};
const W=Object.fromEntries(B.wiki.map(w=>[w[0],w]));
const wiki=(id,names)=>cards(id,names.filter(n=>W[n]).map(n=>[n,W[n][2]]));
const chips=(id,key,opts,then)=>{const d=()=>{$(id).innerHTML=opts.map(o=>`<button aria-pressed="${S.f[key]===o}" data-o="${esc(o)}">${ic('npc:'+o.replace(/,.*/,''))||(id==='f-npc'?ic(assetKey(o)):'')}${esc(o)}</button>`).join('')};d();$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;S.f[key]=b.dataset.o;d();$(id).querySelector('[aria-pressed=true]').focus();then()}};
const input=(id,then)=>{const e=$('q-'+id);e.value=S.q[id]||'';e.oninput=()=>{S.q[id]=e.value;then()}};

const pct=x=>'x'+(Math.round(x*100)/100);
const G=()=>B.guide[S.hive],mmss=m=>`${m|0}:${String(Math.round(m%1*60)).padStart(2,'0')}`;
const tline=b=>`<ol class="tl">${b.line.map(([m,l],i,a)=>`<li style="flex-grow:${Math.max((a[i+1]?a[i+1][0]:b.span)-m,1)}"><b>${mmss(m)}</b>${esc(l)}</li>`).join('')}</ol>`;
const comboCard=c=>`<article${Math.max(...c[6].map(k=>k[0]))>2?' class="broad"':''}>${comb(c[6],'min(88px,calc((100vw - 90px)/4))',{names:1})}<div><h3>${esc(c[0])}</h3>${ul(c[1])}<p>${esc(c[2])}</p>${c[3]?`<p><b>Mutation:</b> ${esc(c[3])}</p>`:''}<p class="muted">First time: ${esc(c[4])}</p></div></article>`;
const picks=(id,a)=>{$(id).innerHTML=a.map(([n,why])=>{const c=B.combos.find(x=>x[0]===n);return`<article><h3>${`<button class="lk" data-combo="${esc(n)}">${esc(n)}</button>`}</h3><p class="faces">${c[6].map(k=>ic('face:'+RB[k[2]].n)).join('')}</p><p><b>${esc(c[1].join('. '))}</b></p><p>${esc(why)}</p><p class="muted">${esc(c[2])}${c[3]?`. ${esc(c[3])} mutation`:''}</p></article>`}).join('')};

/* the long guides: a chapter list beside one open chapter */
const fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[(.+?)\]\((#[\w-]+)\)/g,'<a href="$2">$1</a>');
const IA={'tok:Blue Boost':'face:Cool Bee','tok:Honey Mark':'Honey','st:Gather Voucher':'Quest','Supreme Star Amulet':'Silver Star Amulet','npc:Stick Bug':'Stick Bug','Slot Swapper':'st:Shocked Hive Slot','Rose Field':'st:Rose Field Stamp','Blue Flower Field':'st:Blue Flower Field Stamp','Pepper Patch':'st:Pepper Patch Stamp','Spider Field':'st:Spider Field Stamp','Pine Tree Forest':'st:Pine Tree Forest Stamp','tok:Target Practice':'tok:Target Pratice','Hive Bee':'Atomic Treat','Diamond Star Amulet':'Silver Star Amulet','st:Star Treat':'Star Treat','npc:Onett':'Honey',Sticker:'st:Peace Sign Hand',Puffshroom:'st:Spore Covered Puffshroom'};
const bi=k=>ic(A.i[k]?k:IA[k]||assetKey(k)||'Honey');
const bt=(head,rows)=>{const I=rows.map(r=>spot(String(r[0]))),on=rows.length>1&&I.filter(Boolean).length>=rows.length*.7;return`<table class="stack"><thead><tr>${head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r,j)=>`<tr>${r.map((c,i)=>{const h=fmt(c);return`<td data-l="${esc(head[i])}">${!i&&on?`<div class="wi">${I[j]||'<i class="ic"></i>'}<span>${h}</span></div>`:h}</td>`}).join('')}</tr>`).join('')}</tbody></table>`};
const li=a=>a.map(x=>`<li>${fmt(x)}</li>`).join('');
const FILL=[[4,'Badly overfilling','Your bag is far too small for your pollen. Raise your Balloon Blessing first. Under 60x, that is the first thing to fix. Then look at a two-passive star and Pinecones.'],[6,'Overfilling','You have room for more Diamonds. Add capacity, then turn the 8th Tadpole, Basic or Tabby into one.'],[8.01,'Just right','6 to 8 minutes is where the guides want you. Change nothing here and look at your blessing, nectar and Diamond mutations.'],[10,'Underfilling','Rule out lag first. Then more Blue Pollen and crits on your amulets, a Lip Balm on Bubble Bee, and 10 to 12 Tadpoles with fewer Buoyants.'],[99,'Badly underfilling','A full bag never happens. Check for drift, dropped Focus and low Polar Power before you touch the hive. A Tadpole alt or a better server helps the most.']];
const fillOut=m=>{const f=FILL.find(x=>m<x[0]);return`<b>${m} minutes: ${f[1].toLowerCase()}</b> ${f[2]}`};
const blk=(x,b)=>{
  if(typeof x==='string')return`<p>${fmt(x)}</p>`;
  if(x.h)return`<h3>${fmt(x.h)}</h3>`;
  if(x.l)return`<ul class="plain">${li(x.l)}</ul>`;
  if(x.o)return`<ol class="nums">${li(x.o)}</ol>`;
  if(x.t)return bt(...x.t);
  if(x.g)return`<div class="bits">${x.g.map(([h,t,i])=>`<div><span class="slot">${bi(i)}</span><div><h4>${fmt(h)}</h4><p>${fmt(t)}</p></div></div>`).join('')}</div>`;
  if(x.s)return`<div class="strip">${x.s.map(([n,t])=>`<div><b>${esc(n)}</b><span>${fmt(t)}</span></div>`).join('')}</div>`;
  if(x.q)return x.q.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${fmt(a)}</p></details>`).join('');
  if(x.n)return`<p class="tip">${fmt(x.n)}</p>`;
  if(x.hive)return`<div class="bkhive">${hiveMini(x.hive)}</div>`;
  if(x.combos)return`<div class="minis">${x.combos.map(n=>mini(B.combos.find(c=>c[0]===n))).join('')}</div>`;
  if(x.tool)return`<div class="fill"><label for="fillr">Minutes in the field before you go home</label><select id="fillr">${Array.from({length:19},(_,i)=>3+i/2).map(v=>`<option value="${v}"${v===S.fill?' selected':''}>${v} minutes</option>`).join('')}</select><p aria-live="polite">${fillOut(S.fill)}</p></div>`;
  if(x.use){const h=b.hive||'Blue',C={jobs:[['Job','How many','Who does it','Good to know'],B.jobs[h]],swaps:[['If','Change','Why'],B.swaps[h]]}[x.use];
    if(x.use==='rules')return`<ol class="nums">${B.guide[h].rules.map(([a,t])=>`<li><b>${esc(a)}.</b> ${esc(t)}</li>`).join('')}</ol>`;return bt(...C||B.tables[x.use])}
  return''};
const bkey=e=>e.dataset.book==='hive'?S.hive.toLowerCase():e.dataset.book;
const words=b=>JSON.stringify(b).split(/\s+/).length;
const WIDE=matchMedia('(min-width:981px)');
function book(e){
  const k=bkey(e),b=B.books[k],n=Math.min(S.ch[k]||0,b.ch.length-1),c=b.ch[n],to=(i,t)=>b.ch[i]?`<a class="turn ${t}" href="#${k}-ch${i+1}"><small>${t==='next'?'Next':'Back'}</small>${esc(b.ch[i].t)}</a>`:'<span></span>';
  e.innerHTML=`<details class="toc"${WIDE.matches?' open':''}><summary><span class="slot">${bi(b.icon)}</span><span><b>${esc(b.title)}</b><small>${b.ch.length} chapters, ${Math.round(words(b)/200)} minutes of reading</small></span></summary><ol>${b.ch.map((x,i)=>`<li><a href="#${k}-ch${i+1}"${i===n?' aria-current="true"':''}>${bi(x.i)}<span><b>${i+1}. ${esc(x.t)}</b><small>${esc(x.s)}</small></span></a></li>`).join('')}</ol></details>
  <article class="page" style="--t:url(art/tile-${b.hive?HOME[b.hive]:SC[b.view][0]||HOME[S.hive]}.webp)"><div class="chhead"><span class="slot">${bi(c.i)}</span><div><small>Chapter ${n+1} of ${b.ch.length}</small><h2>${esc(c.t)}</h2><p>${esc(c.s)}</p></div></div><div class="body">${c.b.map(x=>blk(x,b)).join('')}</div><nav class="turns" aria-label="Chapters">${to(n-1,'prev')}${to(n+1,'next')}</nav><p class="muted">Written from ${fmt(b.src)}.</p></article>`;
  const cur=e.querySelector('.toc [aria-current]'),ol=e.querySelector('.toc ol');if(cur&&WIDE.matches)ol.scrollTop=cur.offsetTop-ol.offsetTop-120;wordify(e.querySelector('.body'))}
WIDE.addEventListener('change',()=>document.querySelectorAll('.toc').forEach(t=>t.open=WIDE.matches));

/* combos: small card, what a set of bees can form, and fitting them into 50 slots */
const NEED=new Map(B.combos.map(c=>{const m={};c[6].forEach(k=>m[k[2]]=(m[k[2]]||0)+1);return[c,m]}));
const fits=(c,own)=>{const m=NEED.get(c);for(const k in m)if((own[k]||0)<m[k])return false;return true};
const mini=(c,btn='')=>`<article><button class="shape" data-combo="${esc(c[0])}" aria-label="${esc(c[0])}, see it larger">${comb(c[6].map(([x,y,k,g])=>[x-Math.min(...c[6].map(q=>q[0])),y,k,g]),'46px',{plain:1})}</button><div><h4><button class="lk" data-combo="${esc(c[0])}">${esc(c[0])}</button></h4><p>${esc(c[1].join('. '))}</p>${/Gifted/.test(c[2])||c[3]?`<small>${[/Gifted/.test(c[2])?'Needs gifted bees':'',c[3]?`${c[3]} mutation`:''].filter(Boolean).join(', ')}</small>`:''}${btn}</div></article>`;
const faces=(id,on,extra='')=>{$(id).innerHTML=extra+B.bees.map(b=>{const k=b.n.split(' ')[0].toLowerCase();return`<button data-bee="${k}" aria-pressed="${!!on(k)}" aria-label="${esc(b.n)}" title="${esc(b.n)}" style="--s:${RAR[b.r]}">${ic('face:'+b.n)}</button>`}).join('')};
const bag=k=>Object.fromEntries(hiveOf(k).filter(([a])=>RB[a]));
const counts=p=>p.reduce((m,k)=>{if(k)m[k]=(m[k]||0)+1;return m},{});
const at=(x,h)=>{const r=(h-x%2)/2;return x<0||x>4||r<0||r>9||r%1?-1:x*10+r};
const cellOf=i=>{const x=i/10|0;return[x,2*(i%10)+x%2]};
/* every place a combo could sit in an empty hive */
const SPOTS=new Map;const spots=c=>{if(!SPOTS.has(c)){const o=[],[x0,y0]=c[6][0];for(let i=0;i<50;i++){const[x,h]=cellOf(i),s=c[6].map(([a,b])=>at(x+a-x0,h+b-y0));if(!s.includes(-1))o.push(s)}SPOTS.set(c,o)}return SPOTS.get(c)};
const active=p=>{const used=new Set,o=[];for(const c of [...B.combos].sort((a,b)=>b[6].length-a[6].length)){const s=spots(c).find(s=>s.every((q,i)=>p[q]===c[6][i][2]&&!used.has(q)));if(s){s.forEach(q=>used.add(q));o.push([c,s])}}return o};
const middle=i=>{const[x,h]=cellOf(i);return Math.hypot((x-2)*1.5,(h-10.5)*.87)};
/* place the wanted combos without overlap, then seat everyone else */
function arrange(own,want){
  let left=3e4;const slot=Array(50).fill(''),W2=[...want].sort((a,b)=>b[6].length-a[6].length);
  const go=i=>{if(i===W2.length)return true;const c=W2[i];for(const s of [...spots(c)].sort((a,b)=>b.reduce((t,q)=>t+middle(q),0)-a.reduce((t,q)=>t+middle(q),0))){if(--left<0)return false;if(s.some(q=>slot[q]))continue;s.forEach((q,j)=>slot[q]=c[6][j][2]);if(go(i+1))return true;s.forEach(q=>slot[q]='')}return false};
  if(!go(0))return null;
  const rest={...own};slot.forEach(k=>k&&rest[k]--);const RK=k=>k==='diamond'?0:/^(buoyant|tabby|festive|gummy|digital)$/.test(k)?2:1,q=Object.entries(rest).flatMap(([k,n])=>Array(Math.max(0,n)).fill(k)).sort((a,b)=>RK(a)-RK(b));
  const free=slot.map((k,i)=>k?-1:i).filter(i=>i>=0).sort((a,b)=>middle(a)-middle(b));q.forEach((k,i)=>slot[free[i]]=k);return slot}
const enough=(own,want)=>{const m={};want.forEach(c=>{const n=NEED.get(c);for(const k in n)m[k]=(m[k]||0)+n[k]});for(const k in m)if((own[k]||0)<m[k])return false;return true};
const HV=()=>Object.values(B.guide).flatMap(g=>g.hives);

/* video links by topic */
const vids=k=>B.videos[k].map(([t,id,n])=>`<p class="src"><a href="https://www.youtube.com/watch?v=${id}">${esc(t)}</a><br><span class="muted">YouTube. ${esc(n)}</span></p>`).join('')+(B.tiktok[k]?`<p class="src"><a href="${B.tiktok[k][1]}">${esc(B.tiktok[k][0])} on TikTok</a><br><span class="muted">TikTok's own list of clips on this topic</span></p>`:'');

/* beequip prices. A row is [waxed, [[stat, value]], price named in cubs, demand, earlier price, low, high, open-ended] */
const n0=x=>x>=100?Math.round(x).toLocaleString('en'):String(+x.toFixed(x<1?3:1));
const ptxt=(l,h,o)=>l<0?'No price yet':o?n0(l)+' or more':l===0&&h>0?'Under '+n0(h):l===h?n0(l):n0(l)+' to '+n0(h);
const SS='st:Aquarius Star Sign',DW=['none','very low','low','fair','high','very high'];
const pips=d=>d<0?'':`<span class="pips" role="img" aria-label="Demand ${d} of 5">${[1,2,3,4,5].map(i=>`<i${i<=d?' class="on"':''}></i>`).join('')}</span> ${DW[d]}`;
const span=(n,w)=>{const a=B.bqp[n].filter(r=>r[0]===w&&r[5]>=0);return a.length?[Math.min(...a.map(r=>r[5])),Math.max(...a.map(r=>r[6])),a.length]:null};
const spanT=(n,w)=>{const x=span(n,w);if(!x)return'';const top=B.bqp[n].some(r=>r[0]===w&&r[7]&&r[5]>=x[1]);return x[0]===x[1]?n0(x[0])+(top?' or more':''):n0(x[0])+' to '+n0(x[1])+(top?'+':'')};
const say1=([a,v])=>{const l=a[0].toLowerCase()+a.slice(1);return a==='Stars'?(v==='Not stated'?'Stars not stated':/or less/.test(v)?v.replace(' or',' stars or'):v+(v==='1'?' star':' stars')):v==='Yes'?a:v==='None'?'No '+l:v==='Not stated'?a+', amount not stated':v+' '+l};
const vnum=v=>v==='None'?-2:v==='Not stated'?1e9:(parseFloat(v.replace(/^[+x-]/,''))||0)-(/or less/.test(v)?.01:0);

/* views */
const LATE={Blue:'bend',Red:'red',White:'white'};
const STAGES=[['early','Early game'],['mid','Mid game'],['late','Late game'],['endgame','Endgame']],TOOLS=[['progress','Progress'],['hives','Hives'],['boosting','Boosting'],['robo-bear','Robo Bear'],['amulets','Amulets'],['beequips','Beequips'],['combos','Combos']],ROUND=[['codes','Codes'],['routine','Routine'],['planters','Nectar'],['bosses','Bosses'],['guides','Guides'],['reference','Reference']];
const GUI=[['videos','Video library','Over 270 guide videos by topic'],['planner','Hive planner','Lay out 50 slots and see which combos form'],['quest-guide','Quest guide','Which bears matter, and every free egg'],['gifting','Tickets and gifting','What to buy, who to gift, real odds'],['levels','Bee levels','What level to be at each stage, and what it costs'],['materials','Materials','How much you need, and from where'],['macro','Macro','Settings and hourly reports'],['early-red','Early Red','How it differs from Blue'],['events','Free loot','Sprouts, meteors, Wind Shrine'],['sticker-stack','Sticker Stack','What it gives and when to run it'],['beesmas','Beesmas 2026','New features and machines']];
const NAV=[['home','Home'],['new','Start here'],['quests','Questlines'],...STAGES,...TOOLS,...ROUND];
const REF=[['bees','Bees'],['fields','Fields'],['gear','Gear'],['monsters','Monsters'],['items','Items and planters'],['stickers','Stickers'],['values','Trading values'],['beequip-prices','Beequip prices'],['badges','Badges'],['tables','Abilities and tables'],['updates','Update log'],['a-z','All articles']];
const OLD={map:'early',start:'early',challenges:'robo-bear',mechanics:'tables',history:'updates'};
const main=B.fields.filter(f=>!/Brick/.test(f.n));
const byName=n=>B.bees.find(b=>b.n===n);
/* stage guides */
const ST=B.stages;
const save=()=>{try{localStorage.setItem('bss-guide',JSON.stringify({hive:S.hive}))}catch{}};
const cash=n=>n>=1e12?n/1e12+'T':n>=1e9?n/1e9+'B':n>=1e6?n/1e6+'M':n>=1e3?n/1e3+'K':n;
const priceOf=n=>{const g=B.gear.find(g=>g.n===n);if(g)return cash(g.h);const c=B.planters.find(p=>p.n===n).cost.split(/ honey/i)[0].replace(/,/g,'');return isNaN(c)?c:cash(+c)};
const gate=x=>x.label?x.label:x.gate==='0'?'Start':x.gate+' bees';
const sign=x=>x.sign?x.sign:x.gate==='0'?'No bees <b>needed</b>':`<b>${x.gate}</b> bees`;
const shelf=a=>`<div class="shelf">${a.map(n=>`<button data-card="${esc(n)}"><span class="slot">${ic(n)}</span><b>${esc(n)}</b><span class="price">${ic('Honey')}${priceOf(n)}</span></button>`).join('')}</div>`;
const defs=s=>`<dl class="goals">${s.map(([h,t])=>`<div><dt>${spot(h)||ic(GI[h]||'')}${esc(h)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>`;
const GI={Hive:'Basic Egg',Amulets:'Moon Amulet',Nectar:'nectar:Comforting',Blessing:'tok:Inflate Balloon'};
const HN={bfull:'once you hold 80x or more',b25:'go Blue at 25 bees',b35:'go Blue at 35 bees',mix45:'the mixed hive before it, at 45 bees'};
const hiveRow=k=>Object.values(B.guide).flatMap(g=>g.hives).find(h=>h[0]===k);
const hiveMini=(k,sub)=>{const h=hiveOf(k),r=hiveRow(k);return`${sub?'':`<h3>A hive for this stage: ${esc(r[1])}</h3>`}<p class="counts sm">${h.filter(x=>x[1]>1).map(([b,n])=>`<span><b class="big">${n}</b> ${esc(RB[b].n.replace(/ Bee$/,''))}</span>`).join('')}</p><div class="hivebox mini"><div class="cellwrap">${hiveComb(k)}</div></div><p class="muted">${esc(r[2])}. Bee counts are exact, slot order is ours. <a href="#hives" data-build="${k}">Open on the Hives page</a></p>`};
const SPR=Object.fromEntries(B.spr.map(x=>[x[0],x]));
/* what a road costs: gear, hive slots and the main materials */
function bill(o){
  const m=total(o.s.filter(s=>s.g).map(s=>s.g)),K=['Blue Extract','Red Extract','Stinger','Glitter','Glue','Oil'],b=Math.max(0,...o.s.map(s=>s.b||0)),c=n=>n>25?num(B.misc.slots[n-25][3]):0,L=[];
  if(o.s.some(s=>s.n==='Vicious Bee'))m.Stinger+=250;
  for(const x of o.s)if(SPR[x.n])m.Honey=(m.Honey||0)+SPR[x.n][1];if(m.Honey)L.push([ic('Honey'),short(m.Honey),'gear']);if(o.at)L.push([ic('Honey'),short(c(b)-c(o.at)),'hive slots']);for(const k of K)if(m[k])L.push([ic(k),m[k].toLocaleString('en'),k==='Stinger'?'Stingers':k]);
  return L.length?`<p class="bill"><b>This road costs</b>${L.map(([i,n,t])=>`<span>${i}<b>${n}</b> ${t}</span>`).join('')}</p>`:''}
/* bee level for a step, so nobody levels too little or too much */
const lvR=v=>v[0]===v[1]?String(v[0]):v[0]+' to '+v[1];
const PK={e0:'10',e1:'20',m1:'30',m2:'40',m3:'45',m4:'roll',n1:'n1',n2:'n2',n3:'n3',l1:'l1',l2:'l1',l3:'l1',l4:'l1',l5:'l1',l6:'l1',z1:'z1',z2:'z1',z3:'z1',z4:'z1',z5:'z1'};
const lvBox=id=>{const v=B.lv[id];return`<div class="lvb"><p class="lvn"><small>Bee level</small><b>${lvR(v)}</b></p><div><p><b>Aim for:</b> ${esc(v[3])}</p><p><b class="dn1">Too low?</b> ${esc(v[4])}</p><p><b class="dn1">Too high?</b> ${esc(v[5])}</p>${v[6]?`<p>${esc(v[6])}</p>`:''}</div></div>`};
/* game words: the first time one shows up it can be tapped for its meaning */
const WD={};B.words.forEach((w,i)=>w[1].forEach(a=>WD[a]=i));
/* names of bees, gear, items, bosses and fields open their own card. Names that are also normal words are left out */
{const no=new Set(['Present','Treat','Brick','Coconut','Strawberry','Pineapple','Ticket','Cog','Spider','Frog','Slime','Bloom','Brick Bloom','Mantis','Scorpion','Sprinklers','Oil','Pouch','Jar','Helmet']),add=(a,n)=>{if(!(a in WD)&&!no.has(a))WD[a]=n};
for(const k of['bees','gear','planters','items','mobs','fields','beequips'])for(const x of B[k])add(x.n,x.n);
for(const b of B.bees)add(b.n+'s',b.n);for(const n of['Tadpole','Buoyant','Diamond','Vector'])add(n+'s',n+' Bee');add('Fuzzies','Fuzzy Bee');
for(const[a,n]of[['Micro-Converters','Micro-Converter'],['Bitterberries','Bitterberry'],['Blueberries','Blueberry'],['Moon Charms','Moon Charm'],['Super Smoothies','Super Smoothie'],['Purple Potions','Purple Potion'],['Vicious Bees','Vicious Bee']])add(a,n)}
const WX=new RegExp('(?<![\\w/#-])('+Object.keys(WD).sort((a,b)=>b.length-a.length).map(a=>a.replace(/[/]/g,'\\/')).join('|')+')(?![\\w/-])','g'),NOW='a,button,summary,h1,h2,h3,h4,th,dt,.trail,.tkey,.hivebox,.counts,.muted,.chhead,.wd,select,label';
function wordify(e){
  const seen=new Set,w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),L=[];while(w.nextNode())L.push(w.currentNode);
  for(const n of L){if(!n.data.trim()||n.parentElement.closest(NOW))continue;let h='',p=0;for(const m of n.data.matchAll(WX)){const i=WD[m[0]];if(seen.has(i))continue;seen.add(i);h+=esc(n.data.slice(p,m.index))+`<button class="wd" ${typeof i==='number'?`data-wd="${i}"`:`data-card="${esc(i)}"`}>${esc(m[0])}</button>`;p=m.index+m[0].length}
    if(p){const s=document.createElement('span');s.innerHTML=h+esc(n.data.slice(p));n.replaceWith(...s.childNodes)}}}
const wdPop=i=>{const w=B.words[i];pop(`<h2 id="cardname">${esc(w[0])}</h2><p class="wdt">${esc(w[2])}</p>${w[3]?`<p><a class="btn" href="#${w[3]}">Read more</a></p>`:''}<p class="muted"><a href="#new">All game words</a></p>`)};
/* long details fold away. The choice is remembered */
S.full=(()=>{try{return localStorage.getItem('bss-full')==='1'}catch{return false}})();
const inShort=x=>`<div class="sh"><h3>In short</h3><ul>${B.short[x.id].map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p class="shl"><span>Bee level here: <b>${lvR(B.lv[x.id])}</b></span><a href="#levels" data-lvs="${PK[x.id]}">Check your level</a><a href="#progress" data-pgs="${PK[x.id]}">What to buy now</a></p></div>`;
/* each step is a stretch of the map: signpost, the short version, road, then the details */
function stagePage(k){
  const s=ST[k],R=s.steps.map(x=>B.roads[x.id]);$('ln-'+k).textContent=s.line;
  $('st-'+k).innerHTML=s.steps.map((x,i)=>`<section class="land zone" id="z-${x.id}" style="--t:url(art/tile-${x.f}.webp)">
    <div class="post"><div class="view"><img src="art/field-${x.f}.webp" alt="" loading="lazy"><p class="sign">${sign(x)}</p></div><div class="zb"><h2>${esc(x.t)}</h2><p class="why">${esc(x.why)}</p></div></div>${inShort(x)}
    <div class="trail"></div>
    <details class="more"${S.full?' open':''}><summary>More about this step</summary>${bill(R[i])}${lvBox(x.id)}<div class="post zb"><div class="zc${x.hive||x.plant?'':' one'}"><div><h3>What to know</h3><dl class="facts">${x.info.map(([h,t])=>`<div><dt>${esc(h)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>${defs(x.set)}<p class="tip">${esc(x.tip)}</p>${x.split?`<h3 class="sp">Guides disagree here</h3>${ul(x.split)}`:''}</div>
      <div>${x.hive?[].concat(x.hive).map((k,j)=>j?`<details class="alt2"><summary>Or: ${esc(HN[k]||hiveRow(k)[1])}</summary>${hiveMini(k,1)}</details>`:hiveMini(k)).join(''):''}${x.plant?`<h3>Planters, in this order</h3>${shelf(x.plant)}`:''}</div></div></div></details></section>`).join('');
  $('fl-'+k).innerHTML=`<button class="btn" data-full aria-pressed="${S.full}">${S.full?'Hide the details':'Open all the details'}</button> <span class="wdh">Tap a <b>bold</b> word to see what it is.</span>`;
  $('st-'+k).querySelectorAll('.zone').forEach(z=>{wordify(z.querySelector('.why'));wordify(z.querySelector('.sh'));wordify(z.querySelector('.more'))});wordify($('ln-'+k));
  const E=[...$('st-'+k).querySelectorAll('.trail')];
  R.forEach((o,i)=>trail(E[i],o.s,{max:o.split?3:8,split:o.split,npc:o.npc,num:!o.split}));
  $('sn-'+k).innerHTML=s.steps.map(x=>`<button data-zone="z-${x.id}"><b>${gate(x)}</b>${esc(x.t)}</button>`).join('')+`<button data-zone="wm-${k}"><b>Whole map</b>All of it in one place</button>`;
  /* the whole guide on one map: every road in a row. Endgame splits by colour, so its numbers start again */
  const br=k==='endgame',all=R.flatMap(o=>o.split?[]:o.s),W=$('wm-'+k);
  W.innerHTML=`<h2>The whole ${s.name.toLowerCase()} on one map</h2><p>${br?'Choose one colour and follow only that part, then do the Level 21 part at the end. The numbers start again for each one.':`Every step above in a row, from 1 to ${all.length}. Tap an item to see what it costs.`}</p><div class="wbox">${keyOf(all,br?'Follow the numbers in your colour.':1)}${s.steps.map((x,i)=>`<a class="wseg" href="#${k}-${i+1}"><b>${gate(x)}</b><span>${esc(x.t)}</span><small>Bee level ${lvR(B.lv[x.id])}</small></a><div class="trail"></div>`).join('')}</div>`;
  let from=0;[...W.querySelectorAll('.trail')].forEach((e,i)=>{const o=R[i];trail(e,o.s,{max:o.split?3:8,split:o.split,num:!o.split,nokey:1,from:br?0:from});from+=o.s.length})}
const IX={bees:'face:Basic Bee',fields:'st:Sunflower Field Stamp',gear:'Porcelain Dipper',monsters:'Ladybug',items:'Royal Jelly',stickers:'st:Peace Sign Hand',values:'st:Aquarius Star Sign','beequip-prices':'Kazoo',badges:'Moon Amulet',tables:'tok:Focus',updates:'Present','a-z':'Honey'};
const NI={new:'Basic Egg',progress:'Porcelain Dipper',quests:'npc:Black Bear',videos:'Quest',planner:'st:Shocked Hive Slot',home:'Honey',hives:'Basic Egg',boosting:'Glitter','robo-bear':'npc:Robo Bear',combos:'tok:Token Link',beequips:'Beequip Case',amulets:'Supreme Ant Amulet',planters:'Petal Planter',bosses:'Stinger',routine:'Night Bell',guides:'Quest','quest-guide':'npc:Spirit Bear',gifting:'Star Treat',levels:'Atomic Treat',materials:'Blue Extract',macro:'Cog','early-red':'Demon Mask',events:'Magic Bean','sticker-stack':'st:Peace Sign Hand',beesmas:'Festive Wreath',early:'Backpack',mid:'Silver Star Amulet',late:'face:Digital Bee',endgame:'Dark Scythe',codes:'Ticket',reference:'Translator'};
/* extra buttons on the home cards; a number past the last step opens the sections below the steps */
const gtiles=()=>GUI.map(([k,n,t])=>`<a class="tile" href="#${k}"><span class="slot">${ic(NI[k])}</span><span><b>${n}</b>${t}</span></a>`).join('');
const EXTRA={early:[['early-ch1','In depth','Quest'],['early-ch3','Mixed or Blue?','face:Frosty Bee'],['early-8','Quests','npc:Black Bear'],['levels','Bee levels']],mid:[['mid-ch1','In depth','Quest'],['mid-ch8','First alt','face:Tadpole Bee'],['macro','Macro'],['levels','Bee levels'],['planters','Nectar'],['amulets','Amulets'],['gifting','Gifting'],['materials','Materials']],late:[['late-ch1','In depth','Quest'],['late-ch2','80x, step by step','tok:Inflate Balloon'],['robo-bear','Robo Bear'],['boosting','Boosting'],['late-ch7','Alts','face:Tadpole Bee'],['levels','Bee levels'],['materials','Materials'],['gifting','Gifting']],endgame:[['endgame-ch1','Which colour?','Quest'],['endgame-ch3','Alts','face:Fuzzy Bee'],['boosting','Boosting'],['robo-bear','Robo Bear'],['beequips','Beequips'],['amulets','Amulets']]};
const KEEP=[['Star Egg','Open them once every other gifted bee is in your hive.'],['Diamond Egg','Five go into the Diamond Mask.'],['Star Jelly','Twenty-five go into the Petal Belt.'],['Royal Jelly','Late crafting takes thousands.'],['Blueberry','Every extract, oil and enzyme is made from fruit.'],['Ticket','Save them for a bee or Star Treat you\'ve planned.'],['Glitter','For boosts and top gear.'],['Super Smoothie','Twenty-five go into the Petal Planter.'],['Swirled Wax','For the Petal Planter and the Tide Popper.'],['Caustic Wax','For the Hydroponic Planter.'],['Bitterberry','For mutating your final Mythics.'],['Stinger','For the guards and Vicious Bee.']];
/* the road: stops laid out back and forth, joined by a path */
const stop=s=>{const t=s.e?'Any order':s.w?'Alongside':s.o?'Can skip':'',p=s.p!==undefined?esc(s.p):s.g?ic('Honey')+priceOf(s.g):'',c=s.c||s.g,h=`<span class="hx${s.e?' any':s.w?' side':s.o?' skip':s.k?' key':''}${s.b?' num':''}"><span>${s.b?`<b>${s.b}</b>`:ic(s.i||s.g)}</span></span><span class="tag"><b>${esc(s.b?s.b+' bees':s.n||s.g)}</b>${p?`<span>${p}</span>`:''}${t?`<small class="tg ${s.e?'any':s.w?'side':'skip'}">${t}</small>`:''}</span>`;return s.h?`<a href="#${s.h}">${h}</a>`:c?`<button data-card="${esc(c)}">${h}</button>`:`<span>${h}</span>`};
/* the key sits right on top of its own map and lists only the labels that map uses */
const TK=[['e','any','Any order','buy these in whatever order you like'],['w','side','Alongside','work on it while you do the rest'],['o','skip','Can skip','fine to leave out']];
const keyOf=(a,num)=>{const kt=TK.filter(([k])=>a.some(s=>s[k]&&(k==='e'||!s.e&&(k==='w'||!s.w))));return kt.length||num?`<div class="tkey">${num?`<b>${num===1||num===true?'Follow the numbers.':num}</b>`:''}${kt.map(([,c,n,t])=>`<span><i class="tg ${c}">${n}</i>${t}</span>`).join('')}</div>`:''};
const trail=(e,a,o={})=>{if(!o.nokey){const kh=keyOf(a,o.num),pv=e.previousElementSibling;if(pv&&pv.classList.contains('tkey'))pv.remove();e.classList.toggle('keyed',!!kh);if(kh)e.insertAdjacentHTML('beforebegin',kh)}e._o=o;e.innerHTML=`<svg aria-hidden="true"><path/><path/></svg><ol>${a.map((s,i)=>`<li>${o.num?`<i class="no">${i+1+(o.from||0)}</i>`:''}${stop(s)}</li>`).join('')}</ol>${o.npc?`<img class="deco" src="art/npc-${o.npc}.webp" alt="">`:''}`;lay(e);SEE.observe(e)};
function lay(e){
  const W=e.clientWidth,key=W+'x'+e.clientHeight;if(!W||key===e._w)return;const o=e._o,li=[...e.querySelectorAll('li')],n=o.split?3:Math.max(W<335?2:3,Math.min(o.max||8,W/138|0)),C=o.max||li.length>=n?n:li.length,ol=e.querySelector('ol');
  ol.style.gridTemplateColumns=`repeat(${C},minmax(0,1fr))`;ol.style.maxWidth=o.max?'':C*170+'px';
  /* every row reads left to right */
  let c=0,d=1,r=1;li.forEach((x,i)=>{c=i%C;r=(i/C|0)+1;x.style.gridArea=r+'/'+(c+1)});
  const b=e.getBoundingClientRect(),P=li.map(x=>{const q=x.querySelector('.hx').getBoundingClientRect();return[q.x-b.x+q.width/2|0,q.y-b.y+q.height/2|0]}),z=P[P.length-1],H=e.clientHeight;
  e._end=(c+.5)/C;e._w=W+'x'+H;
    const D=o.split?P.map(p=>`M${W/2} -60L${W/2} 0L${p[0]} ${p[1]-34}L${p.join(' ')}`).join(''):P.map((p,i)=>(i%C?'L':'M')+p.join(' ')).join('');e.querySelectorAll('path').forEach(p=>p.setAttribute('d',D));
  const k=e.querySelector('.deco'),free=d>0?C-1-c:c;if(k){k.hidden=free<2;k.style.height=Math.min(150,H-z[1]+44)+'px';k.style.left=(d>0?(c+1+free/2)/C:free/2/C)*100+'%'}}
const SEE=new ResizeObserver(a=>a.forEach(x=>lay(x.target)));
/* materials in a recipe, with plural names brought back to the item's own */
const ONE=n=>B.items.some(i=>i.n===n)?n:[n.replace(/ies$/,'y'),n.replace(/es$/,''),n.replace(/s$/,'')].find(x=>B.items.some(i=>i.n===x))||n;
const cost=n=>{const g=B.gear.find(g=>g.n===n),p=B.planters.find(p=>p.n===n),m={};for(const x of g?g.ing:p.cost.split(/, (?:and )?/)){const q=/^(?:and )?([\d,.]+)([KMBT]?)×? (.+)$/i.exec(x);if(q)m[/^honey$/i.test(q[3])?'Honey':ONE(q[3])]=+q[1].replace(/,/g,'')*({K:1e3,M:1e6,B:1e9,T:1e12}[q[2]]||1)}return m};
const total=a=>a.reduce((t,n)=>{const m=cost(n);for(const k in m)t[k]=(t[k]||0)+m[k];return t},{});
const short=n=>{for(const[v,u]of[[1e18,'Qn'],[1e15,'Qd'],[1e12,'T'],[1e9,'B'],[1e6,'M'],[1e3,'K']])if(n>=v)return+(n/v).toPrecision(3)+u;return String(Math.round(n))};
const num=s=>+s.replace(/,/g,'');
const V={
guides(){$('l-guides2').innerHTML=gtiles()},
videos(){
  const K=['Blue','Red','White','Combos','Early game','Mid game','Late game','Endgame','Boosting','Macro','Nectar','Amulets','Alts','Beequips','Trading','Stickers','Bosses','Robo Bear','Challenges','Bees','Quests','Gear','Materials','Badges','Tips'],MO=['','January','February','March','April','May','June','July','August','September','October','November','December'],when=w=>w>9999?MO[w%100]+' '+(w/100|0):String(w),key=w=>w>9999?w:(w||0)*100,mm=s=>s>=3600?`${s/3600|0} h ${Math.round(s%3600/60)} min`:s?`${Math.max(1,Math.round(s/60))} min`:'',ti=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`,VI={Blue:'face:Buoyant Bee',Red:'face:Spicy Bee',White:'face:Vector Bee',Combos:'st:Shocked Hive Slot','Early game':'Backpack','Mid game':'Diamond Mask',Endgame:'Petal Wand',Boosting:'Glitter',Macro:'Cog',Nectar:'nectar:Comforting',Amulets:'Silver Star Amulet',Alts:'face:Fuzzy Bee',Beequips:'Caustic Wax',Trading:'Ticket',Stickers:'st:Peace Sign Hand',Bosses:'Coconut Crab','Robo Bear':'npc:Robo Bear',Challenges:'Ant Pass',Bees:'face:Basic Bee',Quests:'npc:Black Bear',Gear:'Porcelain Dipper',Materials:'Glue',Badges:'Moon Amulet',Tips:'Quest'};
  $('vd-line').textContent=`${B.vlib.length} guide videos from ${new Set(B.vlib.map(v=>v[2])).size} channels, sorted by topic, so you can check any page here against someone playing it.`;
  const d=()=>{const t=S.f.vtopic,a=B.vlib.filter(v=>(t==='All'||v[6].includes(t))&&has('videos',v[1],v[2],v[7])).sort(S.f.vsort==='Most watched'?(a,b)=>b[5]-a[5]:S.f.vsort==='Shortest'?(a,b)=>(a[4]||1e9)-(b[4]||1e9):(a,b)=>key(b[3])-key(a[3])||b[5]-a[5]);$('n-videos').textContent=a.length+(a.length===1?' video':' videos');
    $('l-vlib').innerHTML=a.map(([id,n,ch,w,s,v,tp,note,h])=>{const u='https://www.youtube.com/watch?v='+id;return`<article><span class="slot">${ic(VI[t==='All'?tp[0]:t])}</span><div><h3><a href="${u}">${esc(n)}</a></h3><p><b>${esc(ch)}</b> ${[mm(s),w?when(w):'',v?short(v)+' views':''].filter(Boolean).join(', ')}</p>${note?`<p>${esc(note)}</p>`:''}${h?`<p class="jump">${h.map(([a,b])=>`<a href="${u}&amp;t=${a}s">${ti(a)} ${esc(b)}</a>`).join('')}</p>`:''}</div></article>`}).join('')||'<p>Nothing matches. Try a channel name.</p>'};
  chips('f-vtopic','vtopic',['All',...K],d);chips('f-vsort','vsort',['Newest','Most watched','Shortest'],d);input('videos',d);d()},
planner(){
  if(!S.plan){const o=LATE[S.hive];S.plan=arrange(bag(o),[]);S.from=o}
  const GR=['Blue','Red','White'];$('pn-load').innerHTML='<option value="">Your own hive</option>'+GR.map(g=>`<optgroup label="${g}">${B.guide[g].hives.filter(h=>h[5]!=='Alts').map(h=>`<option value="${h[0]}"${h[0]===S.from?' selected':''}>${esc(h[5])}: ${esc(h[1])}</option>`).join('')}</optgroup>`).join('')+`<optgroup label="Alts">${[...new Map(HV().filter(h=>h[5]==='Alts').map(h=>[h[0],h])).values()].map(h=>`<option value="${h[0]}"${h[0]===S.from?' selected':''}>${esc(h[1])}</option>`).join('')}</optgroup>`;
  const say=t=>$('pn-msg').textContent=t;if(!S.plv)S.plv=Array(50).fill(1);if(!S.pg)S.pg=Array(50).fill(false);
  /* bees keep their level and stay gifted when the planner moves them */
  const lay2=p=>{const pool={};S.plan.forEach((k,i)=>k&&(pool[k]=pool[k]||[]).push([S.plv[i],S.pg[i]]));for(const k in pool)pool[k].sort((a,b)=>b[1]-a[1]||b[0]-a[0]);const L=+$('pn-lvl').value,q=p.map(k=>k&&pool[k]&&pool[k].length?pool[k].shift():k?[L,S.pgift]:[1,false]);S.plv=q.map(x=>x[0]);S.pg=q.map(x=>x[1]);S.plan=p};
  const sums=()=>{const on=S.plan.map((k,i)=>[RB[k],S.plv[i],S.pg[i]]).filter(x=>x[0]),t=on.reduce((t,[b,l,g])=>{const w=work(b,l,g);t[0]+=w.gs;t[1]+=w.cs;t[2]+=w.at;t[3]+=l;t[4]+=upto(1,l);return t},[0,0,0,0,0]);table('t-pnlv',['Whole hive','Before boosts'],on.length?[['Average level',f1(t[3]/on.length)],['Gifted bees',`${on.filter(x=>x[2]).length} of ${on.length}`],['Pollen gathered a second',f1(t[0])],['Honey converted a second',f1(t[1])],['Attack, all bees',f1(t[2])],['Honey in Treats from level 1',t[4]?short(t[4]):'None']]:[['Bees','None yet']])};
  const d=()=>{
    const own=counts(S.plan),on=active(S.plan),lit=new Map;on.forEach(([c,s],i)=>s.forEach(q=>lit.set(q,i%6)));
    $('pn-comb').innerHTML=`<div class="cells" style="--u:calc(100cqw / 4);--c:5;--r:21">${S.plan.map((k,i)=>{const[x,y]=cellOf(i),b=RB[k],g=b&&S.pg[i],nm=b?(g?'Gifted ':'')+esc(b.n)+', level '+S.plv[i]:'';return`<button class="cell${g?' g':''}${lit.has(i)?' lit l'+lit.get(i):''}" data-slot="${i}" aria-label="Slot ${i+1}, ${nm||'empty'}" title="${nm||'Empty'}" style="--x:${x};--y:${y};--s:${b?RAR[b.r]:'#fff6da'}">${b?`<span class="in">${face(b.n,g)}</span><span class="lv">${S.plv[i]}</span>`:''}</button>`}).join('')}</div>`;sums();
    $('pn-n').textContent=`${S.plan.filter(Boolean).length} of 50 slots filled, ${on.length} ${on.length===1?'combo':'combos'} formed`;
    $('pn-ah').textContent=on.length?'Combos in this hive':'No combos in this hive yet';
    $('pn-on').innerHTML=on.map(([c],i)=>mini(c,`<span class="key l${i%6}"></span>`)).join('')||'<p>Fit some with the button above, or place the bees by hand.</p>';
    const act=on.map(x=>x[0]),can=B.combos.filter(c=>!act.includes(c)&&fits(c,own));
    $('pn-can').innerHTML=can.map(c=>mini(c,`<button class="btn alt sm" data-add="${B.combos.indexOf(c)}">Add to the hive</button>`)).join('')||'<p>Nothing else fits these bee counts.</p>';
    faces('pn-bees',k=>k===S.pen,`<button data-bee="" aria-pressed="${S.pen===''}" class="rub">Clear slot</button>`);
    try{localStorage.setItem('bss-plan',JSON.stringify(S.plan));localStorage.setItem('bss-plv',JSON.stringify(S.plv));localStorage.setItem('bss-pg',JSON.stringify(S.pg))}catch{}};
  $('pn-load').onchange=e=>{const v=e.target.value;if(!v)return;S.plan=arrange(bag(v),[]);S.plv=Array(50).fill(+$('pn-lvl').value);S.pg=S.plan.map(k=>!!k&&S.pgift);S.from=v;d();say('Loaded. The counts are the guide\'s and the order is ours.')};
  $('pn-bees').onclick=e=>{const b=e.target.closest('[data-bee]');if(!b)return;S.pen=b.dataset.bee;const i=b.dataset.bee;d();$('pn-bees').querySelector(`[data-bee="${i}"]`).focus()};
  $('pn-comb').onclick=e=>{const b=e.target.closest('[data-slot]');if(!b)return;const i=+b.dataset.slot;if(S.pmode==='level'){if(S.plan[i])S.plv[i]=+$('pn-lvl').value}else if(S.pmode==='gift'){if(S.plan[i]){S.pg[i]=!S.pg[i];$('pn-g').checked=S.pgift=S.plan.every((k,j)=>!k||S.pg[j])}}else{S.plan[i]=S.plan[i]===S.pen?'':S.pen;S.plv[i]=+$('pn-lvl').value;S.pg[i]=!!S.plan[i]&&S.pgift;S.from='';$('pn-load').value=''}d();$('pn-comb').querySelector(`[data-slot="${i}"]`).focus()};
  const M=()=>$('pn-mode').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.pmode));M();
  $('pn-mode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;S.pmode=b.dataset.m;M()};
  $('pn-lvl').innerHTML=lvOpt(25,Math.max(...S.plv));$('pn-g').checked=S.pgift;$('pn-g').onchange=e=>{S.pgift=e.target.checked;S.pg=S.plan.map(k=>!!k&&S.pgift);d();say(S.pgift?'Every bee is gifted.':'No bee is gifted.')};
  $('pn-lall').onclick=()=>{const l=+$('pn-lvl').value;S.plv=S.plan.map(k=>k?l:1);d();say(`Every bee is level ${l}.`)};
  $('pn-clear').onclick=()=>{S.plan=Array(50).fill('');S.plv=Array(50).fill(1);S.pg=Array(50).fill(false);S.from='';$('pn-load').value='';d();say('Empty hive. Pick a bee and tap slots.')};
  $('pn-can').onclick=e=>{const b=e.target.closest('[data-add]');if(!b)return;const own=counts(S.plan),c=B.combos[b.dataset.add];let keep=active(S.plan).map(x=>x[0]);const out=[];while(keep.length&&!enough(own,[...keep,c])){const n=NEED.get(c),i=keep.findIndex(k=>Object.keys(NEED.get(k)).some(q=>n[q]));out.push(keep.splice(i<0?0:i,1)[0][0])}let p=arrange(own,[c,...keep]);while(!p&&keep.length){out.push(keep.pop()[0]);p=arrange(own,[c,...keep])}if(!p)return say('That one has no room in this hive.');lay2(p);d();say(`${c[0]} is in.${out.length?' It needed bees from '+out.join(' and ')+', so that came apart.':''}`)};
  $('pn-fit').onclick=()=>{const own=counts(S.plan),A2=[...B.picks[S.hive],...B.picksAny].map(p=>p[0]),R=c=>{const i=A2.indexOf(c[0]);return i<0?99:i},L=B.combos.filter(c=>fits(c,own)).sort((a,b)=>R(a)-R(b)||a[6].length-b[6].length);let w=[],p=null;for(const c of L){if(!enough(own,[...w,c]))continue;const q=arrange(own,[...w,c]);if(q){w.push(c);p=q}}if(!p)return say('These bees don\'t form any combo yet.');lay2(p);d();say(`${active(S.plan).length} combos fit at once. The best picks for ${S.hive} were tried first.`)};
  d()},
'quest-guide'(){},macro(){},'early-red'(){},events(){},'sticker-stack'(){},beesmas(){},
gifting(){
  const P=n=>1e5+1e3*n**(n<500?1.2:1.7),sum=(a,b)=>{let t=0;for(let n=a;n<b;n++)t+=P(n);return t};
  table('t-tprice',['Tickets bought so far','Next ticket','Next 1,000 (one Star Treat)'],[0,1000,5000,10000,25000,49000].map(n=>[n.toLocaleString('en'),short(P(n)),short(sum(n,n+1000))]))},
progress(){
  const P=B.prog,Q=S.pg0||(S.pg0={k:'25'}),lv=p=>p[4]||B.lv[p[0]],why=Object.fromEntries([...B.ord.map(x=>[x[0],x[2]]),...B.skp.map(x=>[x[0],x[1]])]);
  const pic1=n=>ic(assetKey(n))||ic(assetKey(n.replace(/ and .*/,''))),
    mats=n=>{const g=B.gear.find(g=>g.n===n),p=B.planters.find(p=>p.n===n);return n==='Vicious Bee'?'250 Stingers':SPR[n]?SPR[n][2]:g?g.ing.filter(x=>!/Honey$/.test(x)).map(x=>x.replace('×','')).join(', '):p?p.cost.replace(/^[\d.,]+[KMBT]? honey(?:, )?(?:and )?/i,''):''},
    hon=n=>n==='Vicious Bee'?'None':SPR[n]?short(SPR[n][1]):B.gear.some(g=>g.n===n)||B.planters.some(p=>p.n===n)?priceOf(n):'',
    nm=n=>H(`<button class="lk" data-card="${esc(n)}">${pic1(n)}${esc(n)}</button>`);
  const sel=$('pg-sel');sel.innerHTML=['Early game','Mid game','Late game','Endgame'].map(g=>`<optgroup label="${g}">${P.filter(p=>p[2]===g).map(p=>`<option value="${p[0]}"${p[0]===Q.k?' selected':''}>${esc(p[1])}</option>`).join('')}</optgroup>`).join('');
  const d=()=>{const p=P.find(p=>p[0]===Q.k),v=lv(p);
    $('pg-lv').innerHTML=`<p class="what">Bee level at ${esc(p[1])}</p><p class="big1"><b>${lvR(v)}</b></p><p><b>Aim for:</b> ${esc(v[3])}</p><p><b class="dn1">Too low?</b> ${esc(v[4])}</p><p><b class="dn1">Too high?</b> ${esc(v[5])}</p>${v[6]?`<p>${esc(v[6])}</p>`:''}`;
    $('pg-sl').innerHTML=`<p class="what">Hive slots</p><p>${esc(p[8])}</p><p class="what">You should own by now</p><p class="own">${p[5].map(n=>`<span>${pic1(n)}${esc(n)}</span>`).join('')}</p>`;
    $('pg-nh').textContent=p[6].length?'Buy next, in this order':'Nothing to buy right now';$('t-pgn').hidden=!p[6].length;
    table('t-pgn',['Item','Honey','Also needs','Why now'],p[6].map(n=>[nm(n),hon(n),mats(n)||'Nothing else',why[n]]));
    $('pg-skh').hidden=$('pg-sk').hidden=!p[7].length;$('pg-sk').innerHTML=p[7].map(n=>`<li><b>${esc(n)}:</b> ${esc(why[n])}</li>`).join('');
    $('pg-go').innerHTML=`<a class="btn" href="#${p[3]}">Read this part of the guide</a>`};
  sel.onchange=()=>{Q.k=sel.value;d()};d();
  table('t-pga',['You have','Bee level','Buy in this stretch'],P.map(p=>[H(`<button class="lk" data-pgk="${p[0]}">${esc(p[1])}</button>`),H(`<b>${lvR(lv(p))}</b>`),p[6].join(', ')||'Nothing. Save for the star rolls']));
  const lo=b=>{const p=[...P].reverse().find(p=>+p[0]<=b);return b>=50?'15 and up':lvR(lv(p||P[0]))};
  table('t-pgo',['','Item','At','Bee level','Honey','Also needs','Why'],B.ord.map(([n,b,w,o],i)=>[H(`<b class="num1">${i+1}</b>`),nm(n),b?b+' bees':'Start',lo(b),hon(n),mats(n)||'',(o?'Optional. ':'')+w]));
  table('t-pgs',['Item','Why it can wait','Who says so'],B.skp.map(([n,w,o])=>[H(`${pic1(n)}<b>${esc(n)}</b>`),w,o]));
  table('t-pgw',['Sprinkler','Unlock it with','Honey','Players have it at about'],B.spr.map(([n,h,r,b])=>[nm(n),r,h.toLocaleString('en'),b]));
  table('t-pgl',['Bees','Complete Earlygame guide','Two player stage lists','Player progression post'],B.lvsrc);
  $('t-pga').onclick=e=>{const b=e.target.closest('[data-pgk]');if(!b)return;Q.k=sel.value=b.dataset.pgk;d();$('pg-top').scrollIntoView({block:'start'});sel.focus({preventScroll:true})}},
levels(){
  const P=B.prog,lv=p=>p[4]||B.lv[p[0]],BO=[['Stump Snail',6],['King Beetle',7],['Werewolf',7],['Mondo Chick',8],['Tunnel Bear',9],['Coconut Crab',12]],hit=(m,l)=>l>=m?'Always':'1 in '+(2**(m-l)).toLocaleString('en');
  const Q=S.lc||(S.lc={s:'25',l:6});if(!P.some(p=>p[0]===Q.s))Q.s='25';$('lc-st').innerHTML=['Early game','Mid game','Late game','Endgame'].map(g=>`<optgroup label="${g}">${P.filter(p=>p[2]===g).map(p=>`<option value="${p[0]}"${p[0]===Q.s?' selected':''}>${esc(p[1])}</option>`).join('')}</optgroup>`).join('');$('lc-l').innerHTML=lvOpt(22,Q.l);
  const chk=()=>{const p=P.find(p=>p[0]===Q.s),v=lv(p),l=Q.l,r=l<v[0]?0:l>v[1]?2:1,n=B.misc.bond[l];
    $('lc-out').className='bpr lc'+r;$('lc-out').innerHTML=`<p class="what">${esc(p[1])}, bees at level ${l}</p><p class="big1"><b>${['Too low','About right','Too high'][r]}</b></p><p>Players at this point have bees at level <b>${lvR(v)}</b>.</p><p><b>Aim for:</b> ${esc(v[3])}</p>${r===1?'':`<p>${esc(v[r?5:4])}</p>`}${v[6]?`<p>${esc(v[6])}</p>`:''}${n?`<p>Level ${l+1} would cost ${short(num(n[1])*1e3)} honey a bee, or ${short(num(n[1])*1e3*v[2])} for ${v[2]} bees.</p>`:''}<p><a href="#progress" data-pgs="${p[0]}">What to buy at this point</a></p>`;
    table('t-hit',['Boss','Its level','Your bees hit'],BO.map(([b,m])=>[b,String(m),hit(m,l)]));$('lc-h').textContent=`How often level ${l} bees hit`};
  $('lc-st').onchange=e=>{Q.s=e.target.value;chk()};$('lc-l').oninput=e=>{Q.l=+e.target.value;chk()};chk();
  table('t-lvst',['Where you are','Bee level','Aim for'],P.map(p=>[H(`<a href="#${p[3]}">${esc(p[1])}</a>`),H(`<b>${lvR(lv(p))}</b>`),lv(p)[3]]));
  const L=B.misc.bond.map(r=>[+r[0],num(r[1])]),bee=l=>L[l-1][1]*1e3,sum=(a,b)=>L.filter(x=>x[0]>a&&x[0]<=b).reduce((t,x)=>t+x[1]*1e3,0);
  table('t-lvl',['Into level','One bee','50 bees','50 bees, +30% bond'],L.slice(9,22).map(([l])=>[String(l),short(bee(l)),short(bee(l)*50),short(bee(l)*50/1.3)]));
  table('t-lvlsum',['From','One bee','50 bees','50 bees, +30% bond'],[[1,10],[10,15],[15,18],[18,20],[20,21],[21,22]].map(([a,b])=>[`Level ${a} to ${b}`,short(sum(a,b)),short(sum(a,b)*50),short(sum(a,b)*50/1.3)]));
  $('lvl-sum').textContent=`A full hive costs ${short(sum(1,15)*50)} honey to reach level 15, and ${short(sum(15,20)*50)} more to reach level 20. Level 21 alone is ${short(bee(21)*50)}.`},
materials(){
  const h=S.hive,a=total(B.path.early),b=total(B.path.mid),c=total(B.path.end[h]);a.Stinger+=250;const f=x=>x?Math.round(x).toLocaleString('en'):'',K=['Blue Extract','Red Extract','Oil','Enzymes','Glue','Glitter','Stinger','Tropical Drink','Star Jelly','Soft Wax','Hard Wax','Caustic Wax','Swirled Wax','Super Smoothie','Purple Potion','Turpentine','Magic Bean','Coconut','Gumdrops'].filter(k=>a[k]||b[k]||c[k]);
  table('t-mats',['Material','Up to the Supreme Star','Supreme Star to level 20',h+' extras'],K.map(k=>[k,f(a[k]),f(b[k]),f(c[k])]));
  $('mt-line').textContent=`The first column counts all gear from 25 bees, six planters and Vicious Bee. The second is the Hydroponic, Heat-Treated and Petal Planters and the Coconut Belt. ${h} extras are the ${B.path.end[h].map(n=>n.replace(/^The /,'')).join(', ')}. Blue Extract alone takes ${f((a['Blue Extract']+b['Blue Extract'])*50)} Blueberries by level 20.`},
home(){
  $('l-guides').innerHTML=gtiles();
  const tile=([k,n],t)=>`<a class="tile" href="#${k}"><span class="slot">${ic(NI[k])||ic(IX[k])}</span><span><b>${n}</b>${t}</span></a>`;
  $('stagecards').innerHTML=STAGES.map(([k,n])=>{const s=ST[k];return`<div class="stage"><a class="top" href="#${k}"><img src="art/field-${s.steps[k==='mid'?1:2].f}.webp" alt=""><img class="npc" src="art/npc-${SC[k][1]}.webp" alt=""><b>${n}</b></a><p>${esc(s.span)}</p><div class="sb">${s.steps.map((x,i)=>`<a href="#${k}-${i+1}"><b>${gate(x)}</b>${esc(x.t)}</a>`).join('')}</div><div class="sb two2">${EXTRA[k].map(([t,n,i])=>`<a href="#${t}">${ic(i||NI[t])}${n}</a>`).join('')}</div></div>`}).join('');
  $('l-lines').innerHTML=QL.filter(l=>l.st==='main').map(lcard).join('');$('allround').innerHTML=[[ROUND[0],'Free tickets, honey and boosts'],[ROUND[1],'What to collect, and how often'],[ROUND[2],'Every setup, planter costs, wax and materials'],[ROUND[3],'Health, timers and rewards'],[['bees','Bees'],'Every bee and its abilities'],[['gear','Gear'],'Prices and stats'],[['fields','Fields'],'Flowers, nectar and bee gates'],[['values','Trading values'],'Every sticker, skin and voucher'],[['beequip-prices','Beequip prices'],'Pick your stats, get the price'],[['a-z','All articles'],'A full page on everything in the game']].map(([a,t])=>tile(a,t)).join('');
  const BK=['blue','red','white','combos','early','mid','late','endgame','rbc','boost'];$('bk-line').textContent=`${BK.reduce((a,k)=>a+B.books[k].ch.length,0)} chapters, about ${Math.round(BK.reduce((a,k)=>a+words(B.books[k]),0)/200)} minutes of reading.`;
  $('l-books').innerHTML=BK.map(k=>{const b=B.books[k];return`<div class="bookcard c-${k}"><a class="cover" href="#${k}-ch1"><span class="slot">${bi(b.icon)}</span><span><b>${esc(b.title.replace(/^The /,'').replace(/^./,c=>c.toUpperCase()))}</b><small>${b.ch.length} chapters</small></span></a><ol>${b.ch.slice(0,4).map((c,i)=>`<li><a href="#${k}-ch${i+1}">${esc(c.t)}</a></li>`).join('')}</ol><p><a href="#${k}-ch5">And ${b.ch.length-4} more</a></p></div>`}).join('');
  $('vl-line').textContent=`${B.vlib.length} videos, by topic, newest first.`;$('l-videos').innerHTML=['Blue','Red','White','Combos','Early game','Mid game','Late game','Endgame','Boosting','Nectar','Amulets','Macro','Bees','Gear','Quests','Bosses','Robo Bear','Challenges','Stickers','Trading','Materials'].map(t=>`<button data-topic="${t}">${t} (${B.vlib.filter(v=>v[6].includes(t)).length})</button>`).join('');
  $('l-reads').innerHTML=B.reads.map(([t,u,n])=>`<p class="src"><a href="${u}">${esc(t)}</a>${n?`<br><span class="muted">${esc(n)}</span>`:''}</p>`).join('')},
hives(){
  const g=G();$('hv-h').textContent=S.hive+' hive builds';$('hv-line').textContent=g.line;
  const GR=['Early game','Mid game','Late game','Endgame','Boosting and events','Robo Bear','Alts'].filter(s=>g.hives.some(x=>x[5]===s));
  const d=()=>{const[k,n,src,when,notes,cur]=g.hives[S.build[S.hive]]||g.hives[S.build[S.hive]=0],h=hiveOf(k),one=h.filter(x=>x[1]===1&&RB[x[0]]);
    $('f-build').innerHTML=`<div class="chips grp" role="group" aria-label="Kind of hive">${GR.map(s=>`<button aria-pressed="${s===cur}" data-g="${s}">${s}</button>`).join('')}</div><div class="chips" role="group" aria-label="Hives">${g.hives.map((x,i)=>[x,i]).filter(([x])=>x[5]===cur).map(([x,i])=>`<button aria-pressed="${i===S.build[S.hive]}" data-i="${i}">${esc(x[1])}</button>`).join('')}</div>`;$('hv-n').textContent=h.reduce((a,x)=>a+x[1],0)+' bees. The counts are the guide\'s. The order is ours, not slot positions.';
    $('hv-comb').innerHTML=hiveComb(k);
    $('hv-text').innerHTML=`<h2>${esc(n)}</h2><p>${esc(when)}</p><p class="counts">${h.filter(x=>x[1]>1).map(([a,c])=>`<span><b class="big">${c}</b> ${link(RB[a].n)}</span>`).join('')}</p><p><b>One each:</b> ${one.map(([a])=>link(RB[a].n)).join(', ')}</p>${ul(notes)}<p class="muted">Source: ${esc(src)}</p>${g.hives.findIndex(x=>x[0]===LATE[S.hive])<=S.build[S.hive]&&cur==='Endgame'?`<p><b>Leave out:</b> ${esc(g.avoid)}</p>`:''}`};
  $('f-build').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.g;S.build[S.hive]=t?g.hives.findIndex(x=>x[5]===t):+b.dataset.i;d();$('f-build').querySelector(t?'[data-g][aria-pressed=true]':'[data-i][aria-pressed=true]').focus()};d();
  $('pl-ic').innerHTML=ic(NI.planner)},
boosting(){
  $('bo-h').textContent=S.hive+' boosting';$('bo-line').textContent={Blue:'Always in Pine Tree Forest, and mostly for Balloon Blessing. Honey boosts wait until endgame.',Red:'Built around Precise Marks and Scorching Star. Expect your first five to ten to go badly.',White:'Goo, marks and Gummy Star. Record your boosts and watch them back.'}[S.hive];
  $('bo-list').innerHTML=B.boosts[S.hive].map((b,i)=>`<div class="band${i%2?' alt':''}"><h2>${esc(b.t)}</h2><p>${esc(b.s)}</p>${tline(b)}<div class="wideleft"><ol class="steps">${b.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><div><h3>Bring</h3><dl class="mats">${b.mats.map(([a,c])=>`<div><dt>${spot(a)}${esc(a)}</dt><dd>${esc(c)}</dd></div>`).join('')}</dl></div></div><p class="note">${esc(b.warn)}</p>${b.table?`<h3>${esc(b.table[0])}</h3><p>The three guides disagree, so here is each one.</p><table class="stack" id="bt${i}"></table>`:''}</div>`).join('');
  B.boosts[S.hive].forEach((b,i)=>b.table&&table('bt'+i,b.table[1],b.table[2]))},
'robo-bear'(){table('t-robo',['Upgrade','Cap','Each one gives','At the cap'],B.misc.robo.slice(1))},
combos(){
  const L=[['','None'],...B.guide[S.hive].hives.filter(h=>/Early|Mid|Endgame/.test(h[5])).filter((h,i,a)=>i===0||h[5]!==a[i-1][5]||i===a.length-1).map(h=>[h[0],h[1]])];
  if(!S.own){S.own=bag(LATE[S.hive]);S.ownk=LATE[S.hive]}
  const fd=()=>{const a=B.combos.filter(c=>fits(c,S.own)).sort((x,y)=>x[6].length-y[6].length),n=Object.keys(S.own).length;$('cf-load').innerHTML=[...new Map([...L,...B.guide[S.hive].hives.filter(h=>h[0]===LATE[S.hive]).map(h=>[h[0],h[1]])]).entries()].map(([k,t])=>`<button data-load="${k}" aria-pressed="${k===S.ownk}">${k?S.hive+': '+esc(t):'Clear all'}</button>`).join('');faces('cf-bees',k=>S.own[k]);
    $('cf-n').textContent=n?`${n} kinds of bee, ${a.length} ${a.length===1?'combo':'combos'} possible one at a time`:'Pick at least three bees';$('cf-out').innerHTML=a.slice(0,S.more?999:12).map(c=>mini(c)).join('')+(a.length>12&&!S.more?`<button class="btn alt" id="cf-more">Show all ${a.length}</button>`:'')};
  $('cf-load').onclick=e=>{const b=e.target.closest('[data-load]');if(!b)return;const k=b.dataset.load;S.own=k?bag(k):{};S.ownk=k;S.more=false;fd();$('cf-load').querySelector(`[data-load="${k}"]`).focus()};
  $('cf-bees').onclick=e=>{const b=e.target.closest('[data-bee]');if(!b)return;const k=b.dataset.bee;if(S.own[k])delete S.own[k];else S.own[k]=9;S.ownk='-';fd();$('cf-bees').querySelector(`[data-bee="${k}"]`).focus()};
  $('cf-out').onclick=e=>{if(e.target.id==='cf-more'){S.more=true;fd()}};fd();
  $('co-h').textContent='Best picks for '+S.hive;picks('l-picks',B.picks[S.hive]);picks('l-any',B.picksAny);
  const d=()=>{const a=B.combos.filter(c=>(S.f.ctype==='All'||c[5]===S.f.ctype)&&(!S.easy||!c[3]&&!/Gifted/.test(c[2]))&&has('combos',c[0],c[1].join(' '),c[2],c[3],c[4]));$('n-combos').textContent=`${a.length} of ${B.combos.length}. A glowing yellow rim and a different face mean that bee must be gifted.`;$('l-combos').innerHTML=a.map(comboCard).join('')||'<p>Nothing matches. Try one bee name.</p>'};
  chips('f-ctype','ctype',['All',...new Set(B.combos.map(c=>c[5]))],d);$('easy').checked=S.easy;$('easy').onchange=e=>{S.easy=e.target.checked;d()};input('combos',d);d()},
amulets(){
  const g=G();$('am-h').textContent=`Amulets and mutations for ${S.hive}`;$('am-star').textContent=g.star;
  table('t-am',['Amulet','Look for, best first, with top rolls','Skip'],g.amulets);table('t-mu',['Bee','Aim for','Different in'],g.muts);
  const d=()=>{const n=Math.max(1,Math.min(5000,+$('berries').value||1));S.berries=n;const p=100*(1-.99**n);$('berryout').innerHTML=`<p>${p>99.9?'Over 99.9':p.toFixed(1)}% chance of at least one mutation</p><div><i style="width:${p}%"></i></div><p>69 berries gives you even odds, 100 is the average, and 230 gets you to 90%.</p>`};$('berries').value=S.berries;$('berries').oninput=d;d()},
planters(){
  const g=G();$('pl-line').textContent=`${S.hive} priority: ${g.nectar.join(', then ')}. ${g.nectarNote}`;
  $('hours').innerHTML=Array.from({length:25},(_,i)=>`<option value="${i}"${i===S.hours?' selected':''}>${i} ${i===1?'hour':'hours'}</option>`).join('');
  const d=()=>{const h=S.hours=+$('hours').value,f=(h/24)**.7;table('t-nect',['Nectar','At '+h+' hours'],[...B.nect].sort((a,b)=>g.nectar.indexOf(a[0])-g.nectar.indexOf(b[0])).map(([n,e])=>[n,e.map(([l,a,b,u])=>(u?'+'+(a+(b-a)*f).toFixed(1).replace('.0','')+'%':pct(a+(b-a)*f))+' '+l).join(', ')]))};$('hours').oninput=d;d();
  table('t-pcost',['Planter','Costs'],['Plastic','Candy','Red Clay','Blue Clay','Tacky','Pesticide','Heat-Treated','Hydroponic','Petal','The Planter Of Plenty'].map(n=>{const p=B.planters.find(p=>p.n.startsWith(n));return[p.n,p.cost.replace(/^750B Honey/,'750 billion Honey').replace(/^([\d,]+) honey/i,(m,x)=>{const v=+x.replace(/,/g,'');return(v>=1e9?v/1e9+' billion':v>=1e6?v/1e6+' million':x)+' Honey'}).replace(/^(\d+)T Honey/,'$1 trillion Honey').replace(', and ',', ')]}))},
bosses(){table('t-sprout',B.misc.sprout[0],B.misc.sprout.slice(1).filter(r=>r.length>3));table('t-puff',['Level',...B.misc.puff[1]],B.misc.puff.slice(2));table('t-leaves',B.misc.leaves[0],B.misc.leaves.slice(1))},
routine(){},early(){stagePage('early')},mid(){stagePage('mid')},late(){stagePage('late')},
new(){const W=B.words,row=w=>`<div><dt>${esc(w[0])}</dt><dd>${esc(w[2])}${w[3]?` <a href="#${w[3]}">More</a>`:''}</dd></div>`;$('l-words1').innerHTML=W.filter(w=>w[4]).map(row).join('');$('l-words2').innerHTML=W.filter(w=>!w[4]).sort((a,b)=>a[0].localeCompare(b[0])).map(row).join('')},endgame(){stagePage('endgame')},
reference(){
  const C={bees:[46,'bees'],fields:[23,'fields'],gear:[B.gear.length,'pieces of gear'],monsters:[B.mobs.length,'monsters'],items:[B.items.length+B.planters.length,'items and planters'],stickers:[B.stickers.length,'stickers and skins'],badges:[155,'badges, 30 unobtainable'],tables:[B.abilities.length+B.passives.length,'abilities, plus cost tables'],updates:[B.updates.length,'dated updates'],values:[MKN,'prices in Star Signs'],'beequip-prices':[Object.keys(B.bqp).length,'beequips, priced by their stats'],'a-z':[Object.keys(B.aidx).length,'full articles']};
  $('index').innerHTML=REF.map(([k])=>`<a href="#${k}"><span class="slot">${ic(IX[k])||ic('Honey')}</span><span class="big">${C[k][0]}</span>${C[k][1]}</a>`).join('')},
bees(){
  const d=()=>{const a=B.bees.filter(b=>(S.f.rarity==='All'||b.r===S.f.rarity)&&(S.f.color==='All'||b.c===S.f.color)&&has('bees',b.n,b.d,b.t,b.g,b.ab.flat().join(' ')));$('n-bees').textContent=`${a.length} ${a.length===1?'bee':'bees'}`;$('l-bees').innerHTML=a.map(b=>hex(b,S.gift)).join('')};$('bees-g').checked=S.gift;$('bees-g').onchange=e=>{S.gift=e.target.checked;d();$('bl-g').checked=S.gift;T()};
  chips('f-rarity','rarity',['All',...RN],d);chips('f-color','color',['All','Red','Blue','Colorless'],d);input('bees',d);d();
  const K={Rarity:null,Gather:'gs',Convert:'cs',Attack:'at',Speed:'sp',Energy:'en'},T=()=>{if($('bees-g').checked!==S.gift){$('bees-g').checked=S.gift;d()}const k=K[S.f.lsort],a=B.bees.map(b=>[b,work(b,S.lvl,S.gift)]);if(k)a.sort((x,y)=>(y[1][k]||(k==='en'?1e9:0))-(x[1][k]||(k==='en'?1e9:0)));
    table('t-beelvl',['Bee','Pollen a second','Honey a second','Attack','Speed','Energy'],a.map(([b,w])=>[H(`<button class="lk" data-card="${esc(b.n)}">${face(b.n,S.gift)}${S.gift?'Gifted ':''}${esc(b.n)}</button>`),f1(w.gs),f1(w.cs),f1(w.at),f1(w.sp),w.en?f1(w.en):b.e]));
    $('bl-cost').textContent=S.lvl>1?`Level ${S.lvl} costs ${short(upto(1,S.lvl))} honey in Treats for one bee, or ${short(upto(1,S.lvl)*50)} for a hive of 50.`:'Pick a level to see every bee at that level.'};
  $('bl-bar').innerHTML=lvlBar('bl',S.lvl,S.gift);lvlOn('bl',T);chips('f-lsort','lsort',Object.keys(K),T);T();
  table('t-gifted',['Bee','Hive bonus when gifted'],B.bees.map(b=>[H(`<button class="lk" data-card="${esc(b.n)}">${face(b.n,1)}Gifted ${esc(b.n)}</button>`),b.g]))},
fields(){
  const d=()=>{$('l-fields').innerHTML=B.fields.filter(f=>S.f.field==='All'||(S.f.field==='Mixed'?/Assorted|\//.test(f.c):f.c===S.f.field)).map(f=>`<button data-card="${esc(f.n)}">${photo(f)}<h3>${esc(f.n)}</h3><span>${f.b?f.b+' bees':'No bees needed'}${f.f?', '+esc(f.f)+' flowers':''}</span><br><span class="muted">${f.x?esc(f.x)+' nectar':'Retro Swarm Challenge only'}</span></button>`).join('')};
  chips('f-field','field',['All','Red','Blue','White','Mixed'],d);d()},
gear(){
  const d=()=>{const q=S.q.gear;table('t-gear',['Name','Honey','What it does','Also needs','Where'],[...B.gear].reverse().filter(g=>(q||g.k===S.f.gear&&(S.early||g.h>=1e7||!g.h&&/reward/.test(g.sh)))&&has('gear',g.n,g.sh,g.st.join(' '),g.ing.join(' '))).map(g=>[H(link(g.n)),g.h?big(g.h):g.sh.includes('reward')?'Not sold':'Free',H(g.st.map(esc).join('<br>')),g.ing.filter(x=>!/ Honey$/.test(x)).join(', '),g.sh]))};
  chips('f-gear','gear',['Tool','Bag','Mask or hat','Guard','Belt','Boots','Glider'],()=>{S.q.gear=$('q-gear').value='';d()});$('early').checked=S.early;$('early').onchange=e=>{S.early=e.target.checked;d()};input('gear',d);d();
  table('t-spr',['Sprinkler','Honey','Badges needed','How many','Radius','Power','Fires every'],[['Basic Sprinkler','1,111,111','10 Cadet','1','7','7','5 sec'],['Silver Soakers','22,222,222','10 Hotshot','2','7','7','4.5 sec'],['Golden Gushers','333,333,333','10 Ace','3','8','8','4.5 sec'],['Diamond Drenchers','4,444,444,444','10 Master','4','8','9','4 sec'],['The Supreme Saturator','55,555,555,555','10 Grandmaster','1','16','10','1 sec']]);
  cards('l-shops',B.wiki.filter(w=>w[1]==='Shop'&&w[0]!=='Shops').map(w=>[w[0],w[2]]))},
monsters(){
  const t=h=>{h*=S.vicious?.85:1;const m=Math.round(h*3600),s=[[Math.floor(m/86400),'d'],[Math.floor(m%86400/3600),'h'],[Math.floor(m%3600/60),'m'],[m%60,'s']].filter(x=>x[0]);return s.map(x=>x.join('')).join(' ')};
  const d=()=>{$('l-mobs').innerHTML=['Field monsters','Mini-bosses','Bosses','Ant Challenge','Robo Bear','Retro Swarm','Passive and special'].map((g,i)=>{const a=B.mobs.filter(m=>m.g===g&&has('mobs',m.n,m.w));return a.length?`<h2>${g}</h2><table class="stack" id="tm${i}" style="margin-bottom:36px"></table>`:''}).join('')||'<p>Nothing matches. Try a shorter word.</p>';
    ['Field monsters','Mini-bosses','Bosses','Ant Challenge','Robo Bear','Retro Swarm','Passive and special'].forEach((g,i)=>{if($('tm'+i))table('tm'+i,['Name','Level','Health','Damage','Respawn','Where'],B.mobs.filter(m=>m.g===g&&has('mobs',m.n,m.w)).map(m=>[H(link(m.n)),m.lv==='N/A'?'':m.lv,m.bx.hp||'',m.bx.damage||'',m.hr?t(m.hr):m.rt,m.w]))})};
  $('vicious').checked=S.vicious;$('vicious').onchange=e=>{S.vicious=e.target.checked;d()};input('mobs',d);d()},
items(){
  const fav=t=>B.bees.filter(b=>b.t===t).map(b=>link(b.n)).join(', ');
  const bond={'Sunflower Seed':'','Strawberry':'','Pineapple':'','Blueberry':''};
  table('t-treats',['Treat','What it does','Favourite of'],['Treat','Sunflower Seed','Strawberry','Pineapple','Blueberry','Bitterberry','Neonberry','Moon Charm','Gingerbread Bear','Star Treat','Atomic Treat'].map(n=>{const i=B.items.find(x=>x.n===n);return i&&[n,i.d,H(n in bond?fav(n):'')]}).filter(Boolean));
  cards('l-planters',B.planters.map(p=>[p.n,p.description,`<dl class="muted" style="margin:0">${[['Grows in',p.grow],['Faster',p.growbonus],['Nectar',p.nectar],['Loot',p.item],['Cost',p.cost],['Reusable',p.reusable]].filter(x=>x[1]&&x[1]!=='-').map(x=>`<div><b>${x[0]}:</b> ${esc(x[1])}</div>`).join('')}</dl>`]));
  const d=()=>cards('l-items',B.items.filter(i=>has('items',i.n,i.d)).map(i=>[i.n,i.d||i.i,`<p>${i.cd?`<span class="muted">Cooldown: ${esc(i.cd)}. </span>`:''}<button class="lk" data-card="${esc(i.n)}">More</button></p>`]));input('items',d);d()},
beequips(){
  $('bq-h').textContent='Beequips for '+S.hive;const RK={Mandatory:0,'Highly recommended':1,Recommended:2,Optional:3,'For consideration':4,Filler:5,'Last resort':6,'Alts only':7},NM={Mandatory:'Must have','Highly recommended':'Strong pick',Recommended:'Recommended',Optional:'Optional','For consideration':'Situational',Filler:'Filler','Last resort':'Last resort','Alts only':'Alts only'};
  const L=B.bqs.filter(b=>b[2][S.hive]).map(b=>[b[0],...b[2][S.hive]]);
  table('t-bq',['Beequip','Priority','Worn by','Stats to look for'],L.filter(b=>b[1]!=='Avoid').sort((a,b)=>RK[a[1]]-RK[b[1]]).map(b=>[H(`<button class="lk" data-card="${esc(b[0])}">${esc(b[0])}</button>${b[2]?' x'+esc(b[2]):''}`),NM[b[1]],b[3],H(b[4].map(esc).join('<br>'))]));
  const no=L.filter(b=>b[1]==='Avoid').map(b=>b[0]);$('bq-avoid').innerHTML=no.length?`<b>Skip on ${S.hive}:</b> ${esc(no.join(', '))}. Guides differ on a few of these, so check the source guide if you own a very good one.`:'';
  const sel=$('wx-sel');sel.innerHTML=Object.keys(B.wax).map(n=>`<option${n===S.wq?' selected':''}>${esc(n)}</option>`).join('');$('wx-pot').innerHTML=Array.from({length:11},(_,i)=>`<option value="${i/2}"${i/2===S.wp?' selected':''}>${i/2} ${i===2?'star':'stars'}</option>`).join('');
  const wx=()=>{const q=S.wp/5,L=B.wax[S.wq].map(r=>[...r,r[3]+(r[4]-r[3])*q**r[5]]),A=L.reduce((t,r)=>t+r[7],0),N=L.reduce((t,r)=>t+(r[2]?0:r[7]),0),pc=x=>{x*=100;return x>99.9?'Over 99.9%':x>=10?Math.round(x)+'%':x>=.1?x.toFixed(1)+'%':x>=.01?x.toFixed(2)+'%':'Under 0.01%'};
    $('wx-pic').innerHTML=ic(S.wq);
    const Q=L.map(r=>{const p=r[2]?0:r[7]/N,c=r[7]/A;return[r,p,1-(1-.6*(1-(1-p)**2))**5,c,1-(1-c)**4]}).sort((a,b)=>a[0][1]-b[0][1]||b[3]-a[3]);
    table('t-wx',['Upgrade','Each Soft or Hard point','Somewhere in 5 Hard','Each Caustic point','Caustic that lands','Most points'],Q.map(([r,p,h,c,k])=>[H((r[1]===1?'<b>Hive bonus:</b> ':r[1]===2?'<b>Ability:</b> ':'')+esc(r[0].replace(/^A | ability$/g,''))),p?pc(p):'Never',p?pc(h):'Never',pc(c),pc(k),String(r[6])]))};
  sel.onchange=()=>{S.wq=sel.value;wx()};$('wx-pot').oninput=e=>{S.wp=+e.target.value;wx()};wx();
  const d=()=>cards('l-beequips',B.beequips.filter(b=>has('beequips',b.n,b.d,b.st.join(' '),b.ab.join(' '),b.hb.join(' '))).map(b=>[b.n,b.d,`<p class="muted">Bee level ${esc(b.lvl||'any')}${b.who?'. '+esc(b.who):'. Any bee'}. Up to ${esc(b.lim)} equipped</p>${ul(b.st)}${b.ab.length?`<p><b>Ability:</b> ${esc(b.ab.join(', '))}</p>`:''}${b.hb.length?`<p><b>Possible hive bonus:</b> ${esc(b.hb.join(', '))}</p>`:''}`]));input('beequips',d);d()},
stickers(){
  const K={Hive:'Hive skins',Cub:'Cub skins',Voucher:'Vouchers'},T=['All',...new Set(B.stickers.map(s=>K[s[1]]||s[6]))];
  const d=()=>{const a=B.stickers.filter(s=>(S.f.stickers==='All'||(K[s[1]]||s[6])===S.f.stickers)&&has('stickers',s[0],s[2],s[3],s[4],s[5].join(' ')));$('n-stickers').textContent=a.length+' shown';cards('l-stickers',a.map(s=>[s[0],s[2],`${MK[s[0]]?`<p><b>Trade value:</b> ${esc(MK[s[0]][1])} Star Signs, demand ${dm(MK[s[0]][2])}</p>`:''}${s[3]?`<p><b>Stack boost:</b> ${esc(s[3])}</p>`:''}${s[4]?`<p><b>Stack reward:</b> ${esc(s[4])}</p>`:''}${s[5].length?`<details><summary>Where to get it</summary>${ul(s[5])}</details>`:''}`]))};
  chips('f-stickers','stickers',T,d);input('stickers',d);d()},
badges(){$('l-badges').innerHTML=B.badges.map(([h,a],i)=>`<details ${i<3?'open':''}><summary>${esc(h)}</summary><table class="stack" id="bd${i}"></table></details>`).join('');B.badges.forEach(([h,a],i)=>table('bd'+i,['Badge','How','Reward'],a.map(r=>[r[0],r[1]||'',r[2]||''])))},
tables(){
  cards('l-abil',B.abilities);cards('l-pass',B.passives);
  table('t-buffs',['Buff','Source','How to get it','Effect','At max stacks','Lasts'],B.buffs.map(r=>[r[1],r[0],r[2],r[3],r[4]==='-'?'':r[4],r[5]]));
  table('t-bond',['Into level','Bond for that level','Honey in Treats, one bee'],B.misc.bond.map(r=>[r[0],r[1],r[2]]));
  table('t-slots',B.misc.slots[0],B.misc.slots.slice(1));table('t-blend',['Makes','Ingredients'],B.misc.blend);table('t-favor',B.misc.favor[0],B.misc.favor.slice(1));table('t-cub',['Skin','Description','How to get it'],B.misc.cub)},
codes(){
  $('l-codes').innerHTML=[...B.codes.ok].sort((a,b)=>b[3].length-a[3].length).map(c=>`<article><div class="big">${esc(c[0])}</div><ul class="loot">${c[3].map(x=>`<li>${spot(x)||ic('tok:Token Link')}${esc(x)}</li>`).join('')}</ul><p class="muted">${c[4]?'Club members only. ':''}Added ${esc(c[2])}</p><button class="btn" data-copy="${esc(c[0])}">Copy code</button></article>`).join('');
  table('t-old',['Code','Active','Gave'],[...B.codes.old,...B.codes.rp.map(c=>[c[0],c[1],'Ready Player Two event',c[3]])].map(c=>[c[0],c[2],c[3].join(', ')]))},
updates(){const u=a=>a.map(([d,a])=>`<div class="up"><h3><time>${esc(d)}</time></h3><ul>${a.map(([t,c])=>`<li>${esc(t)}${ul(c)}</li>`).join('')}</ul></div>`).join(''),n=x=>/202[56]/.test(x[0]);$('l-updates').innerHTML=u(B.updates.filter(n));$('l-oldup').innerHTML=u(B.updates.filter(x=>!n(x)))},
values(){
  const K=B.mk.map(x=>x[0]),val=t=>{const m=/([\d,.]+)( Bee Cubs?)?/.exec(t.replace(/^Bee Cub/,'1 Bee Cub'));return m?+m[1].replace(/,/g,'')*(m[2]?190:1):-1};
  const d=()=>{let a=B.mk.filter(([c])=>S.f.mk==='All'||c===S.f.mk).flatMap(([c,l])=>l.map(x=>[c,...x])).filter(x=>has('values',x[0],x[1],x[7],x[6]));if(S.f.msort==='Price')a.sort((p,q)=>val(q[2])-val(p[2]));if(S.f.msort==='Demand')a.sort((p,q)=>q[3]-p[3]||val(q[2])-val(p[2]));if(S.f.msort==='Newest change')a.sort((p,q)=>q[4].localeCompare(p[4]));if(S.f.msort==='Name')a.sort((p,q)=>p[1].localeCompare(q[1]));
    $('n-values').textContent=a.length+(a.length===1?' item':' items');
    table('t-values',['Item','Star Signs','Before that','Demand','Kind','Last changed'],a.map(([c,n,p,m,w,b,t,k])=>[H(`<div class="wi">${(k&&(ic(k)||ic("st:"+k)))||ic("st:"+n)||ic(n)}<span>${B.stickers.some(s=>s[0]===(k||n))?`<button class="lk" data-stk="${esc(k||n)}">${esc(n)}</button>`:esc(n)}${t?`<br><small class="muted">${esc(t)}</small>`:''}</span></div>`),H(`<b>${esc(p)}</b>`),H(b?`<span class="${/^Up/.test(b)?'up1':/^Down/.test(b)?'dn1':''}">${esc(b)}</span>`:''),dm(m),c,day(w)]))};
  chips('f-mk','mk',['All',...K],d);chips('f-msort','msort',['Price','Demand','Newest change','Name'],d);input('values',d);d();},
'beequip-prices'(){
  const N=Object.keys(B.bqp),Q=S.bp||(S.bp={n:'Kazoo',w:0,sel:{}});if(!B.bqp[Q.n])Q.n='Kazoo';
  const get=(r,a)=>(r[1].find(x=>x[0]===a)||[0,'None'])[1],fit=(r,sel)=>Object.entries(sel).every(([a,v])=>get(r,a)===v);
  const d=()=>{
    if(!B.bqp[Q.n].some(r=>r[0]===Q.w))Q.w=1-Q.w;
    const R=B.bqp[Q.n].filter(r=>r[0]===Q.w),ST=[...new Set(R.flatMap(r=>r[1].map(x=>x[0])))].sort((a,b)=>(a==='Stars')-(b==='Stars')),M=R.filter(r=>fit(r,Q.sel)),P=M.filter(r=>r[5]>=0),name=esc(Q.n);
    $('bp-pic').innerHTML=ic(Q.n);$('bp-sel').value=Q.n;
    $('bp-wax').innerHTML=[[0,'Not waxed'],[1,'All 5 waxes used']].map(([w,t])=>{const has=B.bqp[Q.n].some(r=>r[0]===w);return`<button data-bw="${w}" aria-pressed="${Q.w===w}"${has?'':' disabled'}>${t}</button>`}).join('');
    $('bp-stats').innerHTML=ST.map(a=>{const V=[...new Set(R.map(r=>get(r,a)))].sort((x,y)=>vnum(x)-vnum(y));if(V.length<2)return`<p class="fix">${ST.length>1||a!=='Stars'?esc(say1([a,V[0]])):'Any '+name+' with '+esc(say1([a,V[0]]))}</p>`;const rest={...Q.sel};delete rest[a];return`<div class="pk"><b>${esc(a)}</b><div class="chips" role="group" aria-label="${esc(a)}">${V.map(v=>`<button data-bk="${esc(a)}" data-bv="${esc(v)}" aria-pressed="${Q.sel[a]===v}"${R.some(r=>get(r,a)===v&&fit(r,rest))?'':' class="off"'}>${esc(v==='None'?'Doesn\'t have it':v==='Yes'?'Has it':v)}</button>`).join('')}</div></div>`}).join('');
    const SK=Object.keys(Q.sel).length,only=M.length>1&&SK?M.find(r=>r[5]>=0&&ST.every(a=>a in Q.sel||get(r,a)==='None')):null,one=M.length===1?M[0]:only,l=P.length?Math.min(...P.map(r=>r[5])):-1,h=P.length?Math.max(...P.map(r=>r[6])):-1,top=P.some(r=>r[7]&&r[5]>=h),t=one?ptxt(one[5],one[6],one[7]):l<0?'No price yet':l===h?ptxt(l,h,top):n0(l)+' to '+n0(h)+(top?' or more':'');
    const per=one&&one[6]>0&&one[6]<1?(a=>{const lo=Math.max(1,Math.round(1/one[6])),hi=one[5]>0?Math.round(1/one[5]):0;return hi&&hi!==lo?`You need about ${lo} to ${hi} of these for 1 Star Sign.`:`You need about ${lo}${hi?'':' or more'} of these for 1 Star Sign.`})():'';
    $('bp-out').innerHTML=`<p class="what">${name}, ${Q.w?'all 5 waxes used':'not waxed'}${one?': '+one[1].map(x=>esc(say1(x))).join(', '):''}</p><p class="big1">${t==='No price yet'?'':ic(SS)}<b>${one&&one[2]?'About ':''}${t}</b>${t==='No price yet'?'':` <span>${t==='1'?'Star Sign':'Star Signs'}</span>`}</p>`+(one?`${one[2]?`<p>Usually paid in cub skins: <b>${esc(one[2])}</b>.</p>`:''}${per?`<p>${per}</p>`:''}${one[3]>=0?`<p>Demand: ${pips(one[3])}</p>`:''}${one[4]?`<p>Price change: <span class="${/^Up/.test(one[4])?'up1':'dn1'}">${esc(one[4])}</span></p>`:''}${only&&h>one[6]?`<p>This is the price if it has nothing else. With more stats it can reach ${n0(h)}${top?' or more':''}, so tap everything yours has.</p>`:''}`:`<p>${M.length} different rolls match. Tap the stats yours has to get one price.</p>`)+(Object.keys(Q.sel).length?'<button class="btn alt sm" id="bp-clr">Start again</button>':'');
    $('bp-note').innerHTML=B.bqn[Q.n]?`<b>Good to know:</b> ${esc(B.bqn[Q.n])}`:'';
    $('bp-lh').textContent=`${Object.keys(Q.sel).length?'Matching':'All'} ${Q.w?'waxed':'unwaxed'} ${Q.n} prices`;
    table('t-bp',['What it has','Star Signs','Demand'],[...M].sort((a,b)=>b[5]-a[5]||b[6]-a[6]).map(r=>[H(r[1].map(x=>esc(say1(x))).join('<br>')),H(`<span class="pz">${r[5]<0?'':ic(SS)}<b>${ptxt(r[5],r[6],r[7])}</b></span>${r[2]?`<small>${esc(r[2])}</small>`:''}`),H(pips(r[3]))]))};
  const go=n=>{Q.n=n;Q.w=0;Q.sel={};d()};
  $('bp-sel').innerHTML=N.map(n=>`<option>${esc(n)}</option>`).join('');$('bp-sel').onchange=e=>go(e.target.value);
  $('bp-wax').onclick=e=>{const b=e.target.closest('[data-bw]');if(!b)return;Q.w=+b.dataset.bw;Q.sel={};d();$('bp-wax').querySelector('[aria-pressed=true]').focus()};
  $('bp-stats').onclick=e=>{const b=e.target.closest('[data-bk]');if(!b)return;const a=b.dataset.bk,v=b.dataset.bv;if(Q.sel[a]===v)delete Q.sel[a];else{Q.sel[a]=v;const R=B.bqp[Q.n].filter(r=>r[0]===Q.w);if(!R.some(r=>fit(r,Q.sel)))Q.sel={[a]:v}}d();[...$('bp-stats').querySelectorAll('[data-bk]')].find(x=>x.dataset.bk===a&&x.dataset.bv===v).focus({preventScroll:true})};
  $('bp-out').onclick=e=>{if(e.target.id==='bp-clr'){Q.sel={};d();$('bp-sel').focus({preventScroll:true})}};
  const mx=n=>Math.max(...B.bqp[n].map(r=>r[6])),bd=()=>{const a=N.filter(n=>has('bpb',n));if(S.f.bsort!=='Name')a.sort((p,q)=>(mx(q)-mx(p))*(S.f.bsort==='Cheapest first'?-1:1));$('n-bpb').textContent=a.length+(a.length===1?' beequip':' beequips');table('t-bpb',['Beequip','Not waxed','All 5 waxes used',''],a.map(n=>[H(`<button class="lk" data-bpick="${esc(n)}">${ic(n)}${esc(n)}</button>`),spanT(n,0),spanT(n,1),H(`<button class="btn alt sm" data-bpick="${esc(n)}" aria-label="Check ${esc(n)}">Check yours</button>`)]))};
  chips('f-bsort','bsort',['Most expensive first','Cheapest first','Name'],bd);input('bpb',bd);bd();
  $('t-bpb').onclick=e=>{const b=e.target.closest('[data-bpick]');if(!b)return;go(b.dataset.bpick);$('bp-top').scrollIntoView({block:'start'});$('bp-sel').focus({preventScroll:true})};
  $('bp-cubs').textContent=B.cubp.map(c=>`${c[0]} ${n0(c[1])} to ${n0(c[2])}`).join(', ')+'.';d()},
'a-z'(){
  const L=Object.entries(B.aidx).map(([k,a])=>[a[0],a[1],(W[a[0]]||[])[2]||'',a[3],k]).sort((a,b)=>a[0].localeCompare(b[0]));
  const d=()=>{const a=L.filter(w=>(S.f.az==='All'||w[1]===S.f.az)&&has('az',w[0],w[2]));$('n-az').textContent=a.length+(a.length===1?' article':' articles');$('l-az').innerHTML=a.map(w=>`<article><a class="lk" href="#w-${w[4]}">${ic(assetKey(w[0]))}${esc(w[0])}</a> <span class="muted">${esc(w[1])}${w[3]?', removed':''}</span>${w[2]?`<p>${esc(w[2].length>190?w[2].slice(0,w[2].lastIndexOf(' ',185))+'...':w[2])}</p>`:''}</article>`).join('')||'<p>Nothing matches. Try one word.</p>'};
  chips('f-az','az',['All',...[...new Set(L.map(w=>w[1]))].sort()],d);input('az',d);d();
  table('t-lb',['Leaderboard','Best','Last on the board','Read on'],B.lb.map(x=>[artOf(x[0])?H(`<a href="#w-${artOf(x[0])}">${esc(x[0])}</a>`):x[0],x[1],x[2],x[3]?day(x[3]):'']))},
article(){
  const k=S.art,a=B.aidx[k],n=a[0],w='https://bee-swarm-simulator.fandom.com/wiki/'+encodeURIComponent(n.replace(/ /g,'_'));
  $('ar-h').textContent=n;$('ar-p').textContent=a[1]+(a[3]?', no longer in the game':'');$('ar-pic').innerHTML=ic(assetKey(n));
  const src=`<p class="src">Adapted from the wiki article <a href="${w}">${esc(n)}</a> by its editors, read 24 December 2026, under <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA</a>. Pictures, sounds and scripts of what characters say are left out.</p>`;
  const put=()=>{if(S.view!=='article'||S.art!==k)return;const[f,h]=B.arts[k];
    const own=[B.bees,B.fields,B.mobs,B.gear,B.items,B.planters,B.beequips].some(l=>l.some(x=>x.n===n)),ql=B.lines.filter(l=>l.g===n||l.n.startsWith(n+':')||l.n===n);
    const bx=B.bees.find(x=>x.n===n);$('ar-b').innerHTML=(bx?`<div class="band pair"><figure><div class="hex" style="--s:${RAR[bx.r]}">${bee(n)}</div><figcaption>${esc(n)}</figcaption></figure><figure><div class="hex g" style="--s:${RAR[bx.r]}">${bee(n,1)}</div><figcaption>Gifted ${esc(n)}</figcaption></figure></div>`:'')+(own||ql.length||MK[n]?`<div class="band honey also">${own?`<button class="btn" data-card="${esc(n)}">Quick card</button>`:''}${ql.map(l=>`<a class="btn" href="#q-${l.k}">${esc(l.n)} quests</a>`).join('')}${MK[n]?`<p><b>Trade value:</b> ${esc(MK[n][1])} Star Signs, demand ${dm(MK[n][2])}</p>`:''}</div>`:'')+(f.length?`<div class="band"><table class="facts"><tbody>${f.map(([a,b])=>`<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>`:'')+`<div class="band wk">${h.replace(/<table>/g,'<div class="scroll"><table>').replace(/<\/table>/g,'</table></div>')}${src}</div>`;frame('article')};
  $('ar-b').innerHTML='<div class="band"><p>Loading the article.</p></div>';
  if(B.arts[k])put();else{const c=document.createElement('script');c.src=`data/a${a[2]}.js`;c.onload=put;c.onerror=()=>{c.remove();if(S.art===k)$('ar-b').innerHTML=`<div class="band"><p>This article didn't load. Check your connection and open it again, or read it <a href="${w}">on the wiki</a>.</p></div>`};document.body.append(c)}}
};
/* questlines: one page each, with ticks and counters kept in this browser */
const QL=B.lines,QK=Object.fromEntries(QL.map(l=>[l.k,l]));
const QI={'black-bear':'npc-black-bear','mother-bear':'npc-mother-bear','panda-bear':'npc-panda-bear','science-bear':'npc-science-bear','dapper-bear':'npc-dapper-bear','spirit-bear':'npc-spirit-bear',onett:'npc-onett','robo-bear':'npc-robo-bear','black-bear-repeat':'npc-black-bear','brown-bear':'npc-brown-bear','polar-bear':'npc-polar-bear','riley-bee':'bee-riley-g','bucko-bee':'bee-bucko-g','honey-bee':'bee-honey','gummy-invasion':'npc-gummy-bear','black-bear-old':'npc-black-bear','brown-bear-old':'npc-brown-bear'};
for(const l of QL)if(/^sun-|^waiting/.test(l.k)||l.k==='egg-hunt-2020')QI[l.k]='npc-sun-bear';
const portrait=l=>`<span class="pt${QI[l.k]?'':' ico'}" style="--t:url(art/tile-${l.f}.webp)">${QI[l.k]?`<img src="art/${QI[l.k]}.webp" alt="" loading="lazy">`:ic(l.i)}</span>`;
const qAll=l=>(l.gr||[]).flatMap(g=>g[2]);
const LTI={'Polar Power':'npc:Polar Bear','Science Enhancement':'npc:Science Bear','Beequip Case Slot':'Beequip Case','The Games: Silver (1/3)':'','Rage Bee Jelly':'face:Rage Bee','Pollen':''};
const lootOf=([n,t])=>{const m=/^(.*?) \((\d+% chance)\)$/.exec(t),nm=m?m[1]:t,i=nm in LTI?ic(LTI[nm]):spot(nm);return`<li>${i||'<i class="hexi"></i>'}<span>${n?`<b>${esc(n)}</b> `:''}${esc(nm)}${m?` <em>${esc(m[2])}</em>`:''}</span></li>`};
const loots=(h,a)=>a?`${h?`<h4>${h}</h4>`:''}<ul class="lts">${a.map(lootOf).join('')}</ul>`:'';
const POL=/\b(Red|Blue|White)\b/;
const OBI=[[/Spiders?\./,'Spider'],[/Army Ants?\./,'Army Ant'],[/Fire Ants?\./,'Fire Ant'],[/Flying Ants?\./,'Flying Ant'],[/Giant Ants?\./,'Giant Ant'],[/Defeat .*\bAnts?\./,'Regular Ant'],[/Red Boost Token/,'tok:Red Boost'],[/Rhino Beetle/,'Rhino Beetle'],[/jelly bean/i,'Jelly Beans'],[/Stick Nymph/,'Stick Bug']];
const obIcon=t=>{for(const[r,k]of OBI)if(r.test(t)&&ic(k))return ic(k);if(/\bTokens?\b/.test(t)&&spot(t)===ic('tok:Token Link')&&!/Token Link/.test(t))return`<i class="hexi ${/blue/i.test(t)?'blue':''}"></i>`;return obIc2(t)};
const obIc2=t=>/werewol/i.test(t)?ic('Werewolf'):/Sunflower Field/.test(t)?ic('st:Sunflower Field Stamp'):spot(t)||`<i class="hexi ${(POL.exec(t)||['',''])[1].toLowerCase()}"></i>`;
const obText=(r,x)=>typeof r==='string'?[esc(r),'']:typeof r[0]==='function'?[esc(r[0](x)),`<small>${esc(r[1])}</small>`]:[esc(r[0]),`<span class="any">${r[1].map(o=>`<span>${esc(o)}</span>`).join('')}</span>`];
/* one quest is one row of a table */
const qhead=(c='Rewards')=>`<thead><tr><th class="c">No.</th><th>Quest</th><th>Objectives</th>${c?`<th>${c}</th>`:''}</tr></thead>`;
const qname=q=>`<b class="qt">${esc(q.n)}</b>`;
function qcard(l,i,q=qAll(l)[i]){
  return`<tr class="q" id="q-${l.k}.${i+1}"><td class="c">${i+1}</td><td data-l="Quest">${qname(q)}${q.g&&q.g!==l.g?`<span class="by">${ic('npc:'+q.g)||ic(q.g)}${esc(q.g)}</span>`:''}${(q.c||[]).map(c=>`<p class="cond">${esc(c)}</p>`).join('')}${q.v?`<p class="qv">${esc(q.v)}</p>`:''}</td>
  <td data-l="Objectives"><ul class="obs">${q.r.map((r,j)=>{const[t,x]=obText(r);return`<li><div>${obIcon(t)}<span>${t}</span></div>${x}</li>`}).join('')}</ul></td>
  <td data-l="Rewards">${loots('',q.w)}${loots('Given when you accept',q.a)}${loots('Handed in with the quest',q.x)}</td></tr>`}
/* amounts for repeatable quests, from the wiki's formulas */
const F=n=>Math.floor(n).toLocaleString('en');
const brownP=c=>x=>{const f=a=>Math.floor((a*x+.5)/100)*100,b=f(2500)+c*f(5000),r=c/1000,q=b+(f(1e13)-b)*(r<1?r**4:r**2),v=10**Math.max(Math.floor(Math.log10(q))-1,1);return Math.floor(q/v+.5)*v};
const seekP=X=>{const q=Math.min(1,Math.max(0,(X-1)/499)),p=1e5+99.9e6*q**2.25+25e3*(X-1)+(X>500?1e6*(X-500):0),s=p>=1e6?5e4:p>=5e5?25e3:p>=1e5?1e4:p>=25e3?5e3:1e3;return Math.floor(p/s)*s};
function nextUp(l,n){
  const X=n+1,L=[],W=[];
  if(l.calc==='honey'){L.push(`Collect ${F(500*X)} Honey Tokens.`);W.push([F(1e3*X*X+1e4),'Honey'],['','Conversion Boost for 30 minutes']);W.push(X%10===0&&X<=100?['1','Star Jelly']:['','One extra reward'])}
  if(l.calc==='seek'){L.push(l.first[X-1]||`Find ${X>=500?6:5} Seeker Stickers Hidden in 3 random places.`,`Collect ${F(seekP(X))} Pollen with the Sticker-Seeker.`,`${X>=250?3:X>=100?2:1} more from the requirement pool.`);if(X%10===0)L.push(`Add ${F((X+1)/2)} Stickers to the Sticker Stack.`);W.push([F(Math.floor(seekP(X)*2/5e4)*5e4),'Honey'],[String(Math.min(1+Math.floor(X/100),5)),'Ticket'],[F(Math.max(Math.floor(X/4),1)),'Royal Jelly'],['','A random Sticker'])}
  if(l.calc==='bee')W.push([F(X%100===0?25e6*X:X%5===0?25e5*Math.floor(X**.95):1e6*Math.floor(X**.9)),'Honey'],['1',l.k==='riley-bee'?'Red Extract':'Blue Extract']);
  if(l.calc==='brown'){const r=l.rj.find(([a])=>{const[p,q]=a.replace(/,/g,'').split('-').map(Number);return n>=p&&n<=q});W.push(['1','Ticket']);if(r)W.push([r[1],'Royal Jelly']);if(X%3===0)W.push(['3','Jelly Beans'])}
  const m=l.ms?.find(x=>+x[0]===X);if(m)W.push(...m[1].split(', access').slice(0,1).map(t=>{const q=/^([\d,]+) (.+)$/.exec(t);return q?[q[1],q[2]]:['',t]}));if(l.calc==='bee'){if(!m&&X%25===0)W.push(['1','Star Jelly']);if(X%5===0)W.push(['','An item from the extra table'])}
  return[L,W]}
const PO=new Set(['brown','bee']),NQ={honey:[1,2,5,10,25,50,100],bee:[1,5,10,25,50,100,200,300,500],brown:[1,10,25,50,100,200,300,500,1000]};
/* an amount at quest 100, with the same amount at quests 10 and 500 under it */
const grow=(l,r)=>{const at=X=>l.calc==='brown'?brownP(X-1):X,o=X=>obText(r,at(X)),[t,y]=o(100);if(!y||typeof r[0]!=='function')return[t,y];const n=x=>x.match(/\d[\d,.]*\d|\d/g)||[],a=n(o(10)[0]),b=n(o(500)[0]),k=n(t).findIndex((v,j)=>v!==a[j]||v!==b[j]);return[t,`<small>${k<0?'':`Quest 10: ${a[k]}. Quest 500: ${b[k]}. `}Formula: ${esc(r[1])}</small>`]};
function repBody(l){
  const N=l.calc==='seek'?[...l.first.map((_,i)=>i+1),50,100,200,300,400,500,600]:NQ[l.calc]||[],R=N.map(X=>[X,...nextUp(l,X-1)]),ob=R.some(x=>x[1].length);
  return`${R.length?`<section class="qpanel" id="qs-count"><h2>How it grows</h2><p>${l.calc==='seek'?'What each rank asks for and pays.':'What these example quest numbers pay, with milestone rewards included.'+(l.calc==='brown'?' Honey is paid too, but it depends on the quest.':'')}</p><table class="stack grow"><thead><tr><th>${l.calc==='seek'?'Rank':'Quest number'}</th>${ob?'<th>Objectives</th>':''}<th>Rewards</th></tr></thead><tbody>${R.map(([X,L,W])=>`<tr><td data-l="${l.calc==='seek'?'Rank':'Quest number'}"><b>${F(X)}</b></td>${ob?`<td data-l="Objectives"><ul class="obs">${L.map(t=>`<li><div>${obIcon(t)}<span>${esc(t)}</span></div></li>`).join('')}</ul></td>`:''}<td data-l="Rewards">${loots('',W)}</td></tr>`).join('')}</tbody></table></section>`:''}
  ${l.warn?`<p class="qv wide">${esc(l.warn)}</p>`:''}
  ${l.pay?`<section class="qpanel" id="qs-pay"><h2>${l.gr?'Rewards':'What each quest pays'}</h2><ul class="plain">${l.pay.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${l.hn?`<table class="stack" id="t-qhn"></table>`:''}</section>`:''}
  ${l.pool&&PO.has(l.calc)?`<section class="qpanel" id="qs-pool"><h2>${l.pool.length} quests it can give</h2><p class="muted">Amounts are for quest number 100. The small text gives two other quest numbers and the wiki's formula, ${l.calc==='brown'?'where P(x) grows with the quests you have finished':'where X is the quest number'}.</p><table class="stack qtab pool">${qhead(l.pool[0].b!==undefined?'Bees needed':'')}<tbody>${l.pool.map((q,i)=>`<tr class="q"><td class="c">${i+1}</td><td data-l="Quest">${qname(q)}${q.v?`<p class="qv">${esc(q.v)}</p>`:''}</td><td data-l="Objectives"><ul class="obs">${q.r.map(r=>{const[t,y]=grow(l,r);return`<li><div>${obIcon(t)}<span>${t}</span></div>${y}</li>`}).join('')}</ul></td>${q.b!==undefined?`<td data-l="Bees needed">${q.b?q.b+' bees':'None'}</td>`:''}</tr>`).join('')}</tbody></table></section>`:''}
  ${(l.gr||[]).map((g,j)=>`<section class="qpanel" id="qg-${j}"><h2>${esc(g[0])}</h2><table class="stack qtab two3">${qhead()}<tbody>${g[2].map((q,i)=>qcard(l,i,q)).join('')}</tbody></table></section>`).join('')}
  ${l.ms?`<section class="qpanel" id="qs-ms"><h2>Milestone rewards</h2><div class="mls"><table><thead><tr><th>${l.calc==='seek'?'Rank':'Quest number'}</th><th>Reward</th></tr></thead><tbody>${l.ms.map(([a,t])=>`<tr><td>${(+a).toLocaleString('en')}</td><td><span class="wi">${spot(t)||'<i class="hexi"></i>'}<span>${esc(t)}</span></span></td></tr>`).join('')}</tbody></table></div></section>`:''}`}
const DAY=d=>{const[y,m,x]=d.split('-');return`${+x} ${['January','February','March','April','May','June','July','August','September','October','November','December'][m-1]} ${y}`};
const srcBox=l=>{const u=t=>'https://bee-swarm-simulator.fandom.com/wiki/'+encodeURIComponent(t.replace(/ /g,'_')),yt=l.s.yt,tt=l.s.tt;return`<section class="qpanel srcbox" id="qs-src"><h2>Sources</h2><div class="two"><div><h3>Bee Swarm Simulator Wiki</h3><ul>${l.s.wiki.map(([t,,d])=>`<li><a href="${u(t)}">${esc(t)}</a> <span class="muted">page edited ${DAY(d)}</span></li>`).join('')}</ul>${l.s.web?`<h3>Other pages</h3><ul>${l.s.web.map(([t,h])=>`<li><a href="${h}">${esc(t)}</a> <span class="muted">read through search results</span></li>`).join('')}</ul>`:''}</div><div>${yt.length?`<h3>YouTube</h3><ul>${yt.map(([i,t])=>`<li><a href="https://www.youtube.com/watch?v=${i}">${esc(t)}</a></li>`).join('')}</ul>`:''}${tt.length?`<h3>TikTok</h3><ul>${tt.map(([t,h])=>`<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ul>`:''}${yt.length||tt.length?'':'<p>No video that covers these quests turned up in our searches.</p>'}</div></div></section>`};
const GRP=[['main','Questlines'],['rep','Repeatable quests'],['past','Past events']];
/* the box at the foot of every questline article that links to all the others */
const rail=k=>`<nav class="navbox" aria-label="All questlines"><h2>Questlines <a href="#quests">Overview</a></h2>${GRP.map(([s,n])=>`<div><h3>${n}</h3><ul>${QL.filter(l=>l.st===s).map(l=>`<li><a href="#q-${l.k}"${l.k===k?' aria-current="page"':''}>${esc(l.n)}</a></li>`).join('')}</ul></div>`).join('')}</nav>`;
function lineGroups(l){
  let i=0;return(l.gr||[]).map(([h,e,a],g)=>{const s=i;i+=a.length;return`<section class="qpanel" id="qg-${g}"><h2>${esc(h)} <span class="qty">${a.length} ${a.length===1?'quest':'quests'}</span></h2><table class="stack qtab">${qhead()}<tbody>${a.map((q,j)=>qcard(l,s+j,q)).join('')}</tbody></table></section>`}).join('')}
function drawLine(){
  const l=QK[S.line],i=QL.indexOf(l),t=qAll(l).length,to=(x,c)=>x?`<a class="turn ${c}" href="#q-${x.k}"><small>${c==='next'?'Next':'Back'}</small>${esc(x.n)}</a>`:'<span></span>';
  const info=[['Quest giver',l.g],['Where',l.loc],['You need',l.need],[l.st==='past'?'Available':'',l.when],[t||l.pool?'Quests':'',l.pool?`${l.pool.length} kinds, given at random`:l.st==='rep'?`${t} kinds, given at random`:t+(l.part?', partly documented':'')]].filter(x=>x[0]&&x[1]);
  const C=[...(l.st==='rep'?[NQ[l.calc]||l.calc==='seek'?['qs-count','How it grows']:0,l.pay&&['qs-pay',l.gr?'Rewards':'What each quest pays'],l.pool&&PO.has(l.calc)&&['qs-pool',l.pool.length+' quests it can give']]:[]),...(l.gr||[]).map((g,j)=>['qg-'+j,g[0]]),l.st==='rep'&&l.ms&&['qs-ms','Milestone rewards'],...(l.tb||[]).map(([h],j)=>['qt-'+j,h]),['qs-src','Sources']].filter(Boolean);
  $('ln-body').innerHTML=`<div class="qtop"><aside class="infobox" aria-label="At a glance"><h2>${esc(l.n)}</h2><div class="ibpic">${portrait(l)}</div><dl>${info.map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></aside>
  <div>
  <nav class="steps-nav" aria-label="Contents">${C.map(([i,n])=>`<button data-zone="${i}">${esc(n)}</button>`).join('')}</nav></div></div>
  ${l.st==='rep'?repBody(l):lineGroups(l)}${(l.tb||[]).map(([h],j)=>`<section class="qpanel" id="qt-${j}"><h2>${esc(h)}</h2><table class="stack" id="t-ql${j}"></table></section>`).join('')}${srcBox(l)}<nav class="turns" aria-label="Questlines">${to(QL[i-1],'prev')}${to(QL[i+1],'next')}</nav>${rail(l.k)}`;
  (l.tb||[]).forEach(([,h,r],j)=>table('t-ql'+j,h,r));if(l.hn)table('t-qhn',['Quest','Honey, where Q is the quest number'],l.hn);}
const lcard=l=>`<a class="lcard" href="#q-${l.k}">${portrait(l)}<span class="lt1"><b>${esc(l.n)}</b><small>${l.st==='past'?esc(l.when):l.pool?`${l.pool.length} ${l.pool.length===1?'kind':'kinds'} of quest`:l.calc==='seek'?'Ranked quests':`${qAll(l).length} ${l.st==='rep'?'kinds of quest':'quests'}`}</small></span><span class="muted">${esc(l.loc||'')}</span></a>`;
const QV={
quests(){
  $('qh-list').innerHTML=GRP.map(([s,h],i)=>`<div class="band ${['','grass','alt past'][i]}"><h2>${h} <span class="qty">${QL.filter(l=>l.st===s).length}</span></h2>${s==='past'?'<p>These have left the game. They are kept for the record.</p>':''}<table class="stack qlist"><thead><tr><th>${s==='rep'?'Quest giver':'Questline'}</th><th>${s==='past'?'Available':'Where'}</th><th>Quests</th><th>You need</th></tr></thead><tbody>${QL.filter(l=>l.st===s).map(l=>`<tr><td><a class="ql" href="#q-${l.k}">${portrait(l)}<span>${esc(l.n)}</span></a></td><td data-l="${s==='past'?'Available':'Where'}">${esc((s==='past'?l.when:l.loc)||'')}</td><td data-l="Quests">${l.pool?`${l.pool.length} ${l.pool.length===1?'kind':'kinds'}`:l.calc==='seek'?'Ranked':qAll(l).length+(s==='rep'?' kinds':'')}</td><td data-l="You need">${esc(l.need||'None')}</td></tr>`).join('')}</tbody></table></div>`).join('')},
line(){const l=QK[S.line];$('ln-h').textContent=l.n;$('ln-p').textContent=l.st==='past'?'Past event. No longer in the game.':l.st==='rep'?'Repeatable quests':`${qAll(l).length} quests, in order`;drawLine()}};
Object.assign(V,QV);
/* detail card */
const dl=a=>`<dl>${a.filter(x=>x[1]).map(([k,v])=>`<dt>${k}</dt><dd>${v&&v.html!==undefined?v.html:esc(v)}</dd>`).join('')}</dl>`;
function pop(h){$('cardbody').innerHTML=h;if(!$('card').open)$('card').showModal();$('card').scrollTop=0}
const day=w=>`${+w.slice(8)} ${['January','February','March','April','May','June','July','August','September','October','November','December'][+w.slice(5,7)-1]} ${w.slice(0,4)}`;
function stkPop(n){const s=B.stickers.find(x=>x[0]===n),m=MK[n];pop(`<h2 id="cardname">${esc(n)}</h2><p class="muted">${esc(s[1]==='Sticker'?s[6]+' sticker':s[1]==='Hive'?'Hive skin':s[1]==='Cub'?'Cub skin':s[1])}</p><span class="pic slot">${ic(assetKey(n))}</span><p><b>${esc(s[2])}</b></p>`+dl([['Trade value',m&&m[1]+' Star Signs'],['Change',m&&m[4]],['Demand',m&&dm(m[2])],['Price last changed',m&&day(m[3])],['Stack boost',s[3]],['Stack reward',s[4]]])+(m&&m[5]?`<p>${esc(m[5])}</p>`:'')+(s[5].length?`<h3>Where to get it</h3>${ul(s[5])}`:''))}
function comboPop(n){const c=B.combos.find(x=>x[0]===n);if(c)pop(`<h2 id="cardname">${esc(n)}</h2><p class="muted">Hive Combo, test realm, ${esc(c[5].toLowerCase())}</p><div class="combos">${comboCard(c).replace(/<h3>.*?<\/h3>/,'')}</div>`)}
const lvlOut=b=>{const l=S.lvl,w=work(b,l,S.gift),up=l>1?upto(1,l):0;return dl([['Gathers',`${f1(w.ga)} pollen every ${w.gt} seconds`],["Makes",`${f1(w.co)} honey every ${w.ct} seconds`],['Energy',w.en?f1(w.en):b.e],['Speed',f1(w.sp)],['Attack',f1(w.at)],['Treats to get here',up?`${short(up)} honey from level 1`:'None'],['Next level',l<25?`${short(upto(l,l+1))} honey`:'This is the highest level']])+`<p class="muted">${l>1?`Against level 1: +${(l-1)*5}% gather and energy, +${(l-1)*10}% convert, +${(l-1)*3}% speed. `:''}Attack never grows with level, but accuracy does: it always hits monsters up to level ${l}${l<25?`, and hits level ${l+1} half the time`:''}. Before boosts, mutations and beequips.</p>`};
function card(n){
  const b=B.bees.find(x=>x.n===n),f=B.fields.find(x=>x.n===n),m=B.mobs.find(x=>x.n===n),g=B.gear.find(x=>x.n===n),i=B.items.find(x=>x.n===n)||B.planters.find(x=>x.n===n),q=B.beequips.find(x=>x.n===n),w=W[n]||W[n+'s'];let h='',t=w?w[1]:'';
  if(b){t=`${b.r} bee, ${b.c==='Colorless'?'colorless':b.c.toLowerCase()}`;h=`<div class="pic hex${S.gift?' g':''}" id="cl-pic" style="--s:${RAR[b.r]}">${bee(b.n,S.gift)}</div><p><b>${esc(b.d)}</b></p><p>${esc(b.i)}</p>`+`<div class="lvlbox">${lvlBar('cl',S.lvl,S.gift)}<div id="cl-out" aria-live="polite">${lvlOut(b)}</div></div>`+dl([['Favourite treat',b.t],['Likes',H(b.l.map(link).join(', '))],['Dislikes',H(b.x.map(link).join(', ')||'Nothing')],['Gifted bonus',b.g]])+(b.st.length>2?`<h3>Always on</h3>${ul(b.st.slice(2))}`:'')+(b.ab.length?`<h3>Abilities</h3>${b.ab.map(a=>`<p>${a[0]?`<b>${esc(a[0])}.</b> `:''}${esc(a[1])}</p>`).join('')}`:'')}
  else if(f){t='Field';const s=f.m.reduce((a,c)=>a+c,0)||1,fan=k=>B.bees.filter(b=>b[k].includes(n)).map(b=>link(b.n)).join(', ');h=`${photo(f,"wide")}<div class="mix" role="img" aria-label="Flower tiles in this field's mix" style="background-image:url(art/tile-${slug(f.n)}.webp)"></div><p>${esc(f.i)}</p>`+dl([['Bees needed',f.b||'None'],['Colour',f.c],['Flowers',f.f+(f.w?` (${f.w} by ${f.h})`:'')],['Flower mix',['White','Red','Blue'].map((c,j)=>f.m[j]?`${c} ${Math.round(100*f.m[j]/s)}%`:'').filter(Boolean).join(', ')],['Nectar',f.x],['Bees that like it',H(fan('l')||'None')],['Bees that dislike it',H(fan('x')||'None')],['Monsters',H(B.mobs.filter(m=>/Field monsters|osses/.test(m.g)&&m.w.includes(n)).map(m=>link(m.n)).join(', ')||'None')]])}
  else if(m){t=m.g;h=`<p>${esc(m.i)}</p>`+dl([['Level',m.lv],['Health',m.bx.hp],['Damage',m.bx.damage],['Respawn',m.bx.timer||m.rt],['Battle points',m.bx.points],['Bond',m.bx.bond],['Honey',m.bx.honey],['Where',m.w],['Good to know',m.ft]])}
  else if(g){t=g.k;h=`<p>${esc(g.i)}</p>`+dl([['Honey',g.h?big(g.h):''],['Where',g.sh]])+`<h3>Stats</h3>${ul(g.st)}`+(g.ing.length?`<h3>Full cost</h3>${ul(g.ing)}`:'')}
  else if(q){t='Beequip';h=`<p>${esc(q.d)}</p>`+dl([['Bee level',q.lvl],['Limit',q.lim],['Worn by',q.who||'Any bee'],['Ability',q.ab.join(', ')]])+ul(q.st)+(q.hb.length?`<h3>Possible hive bonus</h3>${ul(q.hb)}`:'');if(B.bqp[q.n]){const u=spanT(q.n,0),x=spanT(q.n,1);h+=`<h3>What it sells for</h3><table class="cardp"><tbody>${[['Not waxed',u],['All 5 waxes used',x]].filter(y=>y[1]).map(([a,b])=>`<tr><th>${a}</th><td>${ic(SS)}<b>${b}</b> Star Signs</td></tr>`).join('')}</tbody></table><p>The price depends on its stats.</p><p><a class="btn" href="#beequip-prices" data-vq="${esc(q.n)}">Check the price of yours</a></p>`}}
  else if(i){t='Item';h=`<p><b>${esc(i.d||i.description)}</b></p><p>${esc(i.i||(w?w[2]:''))}</p>`+dl([['Grows in',i.grow],['Cost',i.cost],['Cooldown',i.cd]])}
  else if(artOf(n)){location.hash='w-'+artOf(n);return}
  else if(w)h=`<p>${esc(w[2])}</p>`;
  else return;
  const p=b||f?'':ic(assetKey(n));
  pop(`<h2 id="cardname">${b&&S.gift?'Gifted ':''}${esc(n)}</h2><p class="muted">${esc(t)}</p>${p?`<span class="pic slot">${p}</span>`:''}${h}<p style="clear:both;padding-top:12px">${artOf(n)?`<a class="btn" href="#w-${artOf(n)}">Read the full article</a>`:`<a href="https://bee-swarm-simulator.fandom.com/wiki/${encodeURIComponent(n.replace(/ /g,'_'))}">Full article on the wiki</a>`}</p>`);
  if(b)lvlOn('cl',()=>{const P=$('cl-pic');if(P.classList.contains('g')!==S.gift){P.classList.toggle('g',S.gift);P.innerHTML=bee(b.n,S.gift)}$('cardname').textContent=(S.gift?'Gifted ':'')+b.n;$('cl-out').innerHTML=lvlOut(b);if(S.view==='bees')V.bees();else delete done.bees})}

/* search */
const KNOWN=new Set([...B.wiki.map(w=>w[0]),...B.bees.map(b=>b.n),...B.gear.map(b=>b.n),...B.beequips.map(b=>b.n)]);
const ALL=[...Object.entries(B.aidx).filter(([k,a])=>!KNOWN.has(a[0])).map(([k,a])=>({n:a[0],t:a[1],a:`data-go="w-${k}"`})),...B.stickers.filter(s=>!KNOWN.has(s[0])).map(s=>({n:s[0],t:s[1]==='Sticker'?'Sticker':s[1]==='Hive'?'Hive skin':s[1]==='Cub'?'Cub skin':s[1],a:`data-stk="${esc(s[0])}"`})),...[...NAV,...GUI,...REF].map(([k,n])=>({n,t:'Page',a:`data-go="${k}"`})),...[...new Set([...B.wiki.map(w=>w[0]),...B.bees.map(b=>b.n),...B.gear.map(b=>b.n),...B.beequips.map(b=>b.n)])].map(n=>({n,t:artOf(n)?B.aidx[artOf(n)][1]:W[n]?W[n][1]:'',a:`data-card="${esc(n)}"`})),...Object.entries(B.books).flatMap(([k,b])=>b.ch.map((c,i)=>({n:c.t,t:b.title.replace(/^The /,'').replace(/ guide$/,' guide')+', chapter '+(i+1),a:`data-go="${k}-ch${i+1}"`}))),...B.combos.map(c=>({n:c[0],t:'Hive Combo',a:`data-combo="${esc(c[0])}"`})),...QL.flatMap(l=>[{n:l.n,t:'Questline',a:`data-go="q-${l.k}"`},...(l.st==='rep'?l.pool||[]:[]).map(q=>({n:q.n,t:'Repeatable quest',a:`data-go="q-${l.k}"`})),...qAll(l).map((q,i)=>({n:q.n,t:l.n+', quest '+(i+1),a:`data-go="q-${l.k}.${i+1}"`}))])];
$('find').oninput=e=>{const q=e.target.value.toLowerCase().trim(),h=$('hits');h.hidden=!q;if(!q)return;const rank=x=>{const n=x.n.toLowerCase();return n===q?0:n.startsWith(q)?1:2},a=ALL.filter(x=>x.n.toLowerCase().includes(q)).sort((x,y)=>rank(x)-rank(y)||x.n.localeCompare(y.n)).slice(0,14);h.innerHTML=a.map(x=>`<button ${x.a}><b>${x.t==='Page'||x.t==='Hive Combo'||/chapter|quest/i.test(x.t)?'':ic(assetKey(x.n))}${esc(x.n)}</b><span>${esc(x.t)}</span></button>`).join('')||'<p style="padding:8px;margin:0">No match. Try one word, like "tide" or "safari".</p>'};
$('find').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('hits').querySelector('button')?.click()}if(e.key==='Escape')$('hits').hidden=true};
document.addEventListener('click',e=>{
  if(!e.target.closest('.find'))$('hits').hidden=true;
  const wb=e.target.closest('[data-wd]');if(wb){wdPop(+wb.dataset.wd);return}
  const fb=e.target.closest('[data-full]');if(fb){S.full=!S.full;try{localStorage.setItem('bss-full',S.full?'1':'0')}catch{}document.querySelectorAll('.zone .more').forEach(d=>d.open=S.full);document.querySelectorAll('[data-full]').forEach(b=>{b.textContent=S.full?'Hide the details':'Open all the details';b.setAttribute('aria-pressed',S.full)});return}
  const bd=e.target.closest('[data-build]');if(bd)for(const h in B.guide){const i=B.guide[h].hives.findIndex(x=>x[0]===bd.dataset.build);if(i>=0){S.build[h]=i;if(S.hive!==h){S.hive=h;save();document.documentElement.dataset.hive=h;COL.forEach(v=>delete done[v]);paint();pickers()}delete done.hives}}
  const vt=e.target.closest('[data-topic]');if(vt){S.f.vtopic=vt.dataset.topic;delete done.videos;location.hash='videos';return}
  const go=e.target.closest('[data-go]');if(go){$('hits').hidden=true;location.hash=go.dataset.go;return}
  const sk=e.target.closest('[data-stk]');if(sk){$('hits').hidden=true;stkPop(sk.dataset.stk);return}
  const ls=e.target.closest('[data-lvs]');if(ls){const p=B.prog.find(p=>p[0]===ls.dataset.lvs);S.lc={s:p[0],l:(p[4]||B.lv[p[0]])[0]};delete done.levels}
  const ps=e.target.closest('[data-pgs]');if(ps){S.pg0={k:ps.dataset.pgs};delete done.progress}
  const vqb=e.target.closest('[data-vq]');if(vqb){S.bp={n:vqb.dataset.vq,w:0,sel:{}};delete done['beequip-prices'];$('card').close();if(S.view==='beequip-prices')show()}
  const cb=e.target.closest('[data-combo]');if(cb){$('hits').hidden=true;comboPop(cb.dataset.combo);return}
  const hv=e.target.closest('[data-hive]');if(hv&&hv.tagName==='BUTTON'){const p=hv.parentNode;setHive(hv.dataset.hive);p.querySelector('[aria-pressed=true]').focus();return}
  const c=e.target.closest('[data-card]');if(c){$('hits').hidden=true;card(c.dataset.card);return}
  const p=e.target.closest('[data-copy]');if(p)Promise.resolve().then(()=>navigator.clipboard.writeText(p.dataset.copy)).then(()=>'Copied',()=>'Select and copy it').then(t=>{p.textContent=t;setTimeout(()=>p.textContent='Copy code',1600)});
  if(e.target===$('card'))$('card').close()});
document.addEventListener('input',e=>{if(e.target.id==='fillr'){S.fill=+e.target.value;e.target.nextElementSibling.innerHTML=fillOut(S.fill)}});
$('shut').onclick=()=>$('card').close();

/* hive colour: the pages in COL redraw when it changes */
const COL=['home','materials','hives','boosting','combos','beequips','amulets','planters'];
function setHive(h){S.hive=h;save();document.documentElement.dataset.hive=h;COL.forEach(v=>delete done[v]);paint();pickers();done[S.view]=1;V[S.view]();books(S.view);frame(S.view)}
const books=v=>document.querySelectorAll(`[data-view="${v}"] [data-book]`).forEach(book);
function paint(){S.own=null;document.body.style.setProperty('--field',`url(art/tile-${HOME[S.hive]}.webp)`)}
function pickers(){document.querySelectorAll('[data-pick]').forEach(p=>p.innerHTML=Object.keys(B.guide).map(h=>`<button data-hive="${h}" aria-pressed="${h===S.hive}">${h}</button>`).join(''))}

/* the field shown with each page's guide, and the bear beside each stage */
const HOME={Blue:'pine-tree-forest',Red:'pepper-patch',White:'spider-field'};
const SC={new:['sunflower-field','black-bear'],progress:['mountain-top-field','black-bear'],videos:['sunflower-field','onett'],planner:[0,'bee-bear'],home:[0,''],hives:[0,'black-bear'],boosting:[0,'science-bear'],'robo-bear':['mixed-brick-field','robo-bear'],combos:[0,'onett'],beequips:[0,'bee-bear'],amulets:[0,'mother-bear'],planters:[0,'dapper-bear'],bosses:['coconut-field','crab'],routine:['sunflower-field','polar-bear'],early:['sunflower-field','black-bear'],mid:['clover-field','brown-bear'],late:['rose-field','robo-bear'],endgame:['coconut-field','science-bear'],guides:['clover-field','science-bear'],'quest-guide':['clover-field','black-bear'],gifting:['dandelion-field','mother-bear'],levels:['sunflower-field','mother-bear'],materials:[0,'dapper-bear'],macro:['pine-tree-forest','robo-bear'],'early-red':['pepper-patch','brown-bear'],events:['pumpkin-patch','panda-bear'],'sticker-stack':['mushroom-field','bubble-bee-man'],beesmas:['spider-field','polar-bear'],codes:['dandelion-field','bubble-bee-man'],reference:['mushroom-field','panda-bear'],bees:['dandelion-field','bee-bear'],fields:['strawberry-field','mother-bear'],gear:['sunflower-field','dapper-bear'],monsters:['cactus-field','vicious'],quests:['clover-field','black-bear'],items:['sunflower-field','dapper-bear'],stickers:['mushroom-field','science-bear'],badges:['clover-field','panda-bear'],tables:['strawberry-field','science-bear'],updates:['dandelion-field','onett'],'a-z':['mushroom-field','brown-bear']};
/* page furniture: breadcrumbs above the title, and a contents box on longer pages */
/* "Something wrong?" on every page. Put a form or Discord link here and the button appears. The word PAGE in the link becomes the page's address */
const REPORT='';
const CR=(...a)=>$('crumbs').innerHTML=(REPORT?'<button class="rep" id="rep">Something wrong?</button>':'')+`<ol>${a.map(([n,h])=>`<li>${h?`<a href="#${h}">${esc(n)}</a>`:`<span aria-current="page">${esc(n)}</span>`}</li>`).join('')}</ol>`;
function frame(v){
  const l=QK[S.line],N=NAV.find(x=>x[0]===v),r=REF.find(x=>x[0]===v),g=GUI.find(x=>x[0]===v),M=['Main page','home'];
  if(v==='home')CR(['Main page']);else if(v==='line')CR(M,['Questlines','quests'],[l.n]);else if(v==='article')CR(M,['All articles','a-z'],[B.aidx[S.art][0]]);else if(r)CR(M,['Reference','reference'],[r[1]]);else if(g)CR(M,['Guides','guides'],[g[1]]);else CR(M,[N?N[1]:v]);
  const e=document.querySelector(`[data-view="${v}"]`),old=e.querySelector('[data-auto]');if(old)old.remove();if(v==='home'||v==='line'||e.querySelector('.steps-nav'))return;
  const H=[...e.querySelectorAll('.band h2')].filter(x=>x.textContent&&!x.closest('.minis,.cards'));if(H.length<4)return;
  H.forEach((x,i)=>x.id=x.id||`${v}-h${i}`);e.firstElementChild.insertAdjacentHTML('afterend',`<nav class="steps-nav" data-auto aria-label="Contents">${H.map(x=>`<button data-zone="${x.id}">${esc([...x.childNodes].filter(n=>n.nodeType===3||/^(A|B|SUP)$/.test(n.tagName)).map(n=>n.textContent).join('').trim())}</button>`).join('')}</nav>`)}

/* routing */
const done={};
function show(){
  let h=location.hash.slice(1);h=OLD[h]||h;const cm=/^([a-z]+)-ch(\d+)$/.exec(h),bk=cm&&B.books[cm[1]];if(bk){h=bk.view;S.ch[cm[1]]=Math.max(0,Math.min(bk.ch.length,+cm[2])-1);if(bk.hive&&bk.hive!==S.hive){S.hive=bk.hive;save();document.documentElement.dataset.hive=S.hive;COL.forEach(v=>delete done[v]);paint();pickers()}}const qm=/^q-([a-z0-9-]+)(?:\.(\d+))?$/.exec(h),ql=qm&&QK[qm[1]];let nl=false;if(ql){h='line';nl=S.line!==qm[1];S.line=qm[1];if(qm[2]&&S.f.qshow!=='All')S.f.qshow='All';delete done.line}else if(h==='line')h='quests';const am=/^w-([a-z0-9-]+)$/.exec(h);if(am&&B.aidx[am[1]]){h='article';nl=S.art!==am[1];S.art=am[1];delete done.article}else if(am||h==='article')h='a-z';const st=/^(early|mid|late|endgame)-(\d)$/.exec(h);if(st)h=st[1];const v=V[h]?h:'home',moved=S.view!==v||nl,ref=v==='article'||REF.some(r=>r[0]===v),gui=v==='guides'||GUI.some(r=>r[0]===v),sub=ref?REF:gui?GUI:0;S.view=v;
  if($('card').open)$('card').close();
  document.querySelectorAll('[data-view]').forEach(s=>s.hidden=s.dataset.view!==v);
  const tab=v==='line'?'quests':ref?'reference':gui?'guides':v,on=st?v+'-'+st[2]:v==='line'?'q-'+S.line:v;
  document.querySelectorAll('#menu a,#dock a,#tabs a').forEach(a=>a.hash==='#'+tab||on&&a.hash==='#'+on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));document.querySelectorAll('#menu details').forEach(d=>{if(d.querySelector('[aria-current]:not([data-top])'))d.open=true});
  if(ST[v])delete done[v];const cur=$('tabs').querySelector('[aria-current]');if(cur)$('tabs').scrollLeft=cur.offsetLeft-$('tabs').clientWidth/2+cur.offsetWidth/2;
  $('sub').hidden=!sub;if(sub)$('sub').innerHTML=sub.map(([k,n])=>`<a href="#${k}"${k===v?' aria-current="page"':''}>${n}</a>`).join('');
  if(!done[v]){done[v]=1;V[v]();document.querySelectorAll(`[data-view="${v}"] [data-trail]`).forEach(e=>e._o||trail(e,B.trails[e.dataset.trail]));books(v)}else if(bk)books(v);frame(v);
  if(moved)scrollTo(0,0);if(ql&&qm[2]){const at=location.hash,go=n=>requestAnimationFrame(()=>{if(location.hash!==at)return;document.getElementById(`q-${qm[1]}.${qm[2]}`)?.scrollIntoView();if(n)go(n-1)});go(10)}if(st)[...document.querySelectorAll(`[data-view=${v}] .zone,[data-view=${v}]>.zones~:is(.band,.book)`)][st[2]-1]?.scrollIntoView();if(bk){const e=document.querySelector(`[data-view=${v}] [data-book]`),go=()=>(WIDE.matches?e:e.querySelector('.page')).scrollIntoView();go();const at=location.hash,again=n=>requestAnimationFrame(()=>{if(location.hash!==at)return;go();if(n)again(n-1)});again(14)}}
function boot(d){
  try{const l=JSON.parse(localStorage.getItem('bss-guide'));if(l)S.hive=l.hive||'Blue';const p=JSON.parse(localStorage.getItem('bss-plan'));if(Array.isArray(p)&&p.length===50)S.plan=p.map(k=>RB[k]?k:'');const v=JSON.parse(localStorage.getItem('bss-plv'));if(S.plan&&Array.isArray(v)&&v.length===50)S.plv=v.map(x=>Math.max(1,Math.min(25,x|0)));const g=JSON.parse(localStorage.getItem('bss-pg'));if(S.plan&&Array.isArray(g)&&g.length===50)S.pg=g.map((x,i)=>!!x&&!!S.plan[i]);if(S.pg&&S.plan.some(Boolean))S.pgift=S.plan.every((k,i)=>!k||S.pg[i])}catch{}

  if(d&&d.f){for(const k in d)if(k!=='f'&&k!=='view'&&k in S)S[k]=d[k];Object.assign(S.f,d.f)}
  if(!B.guide[S.hive])S.hive='Blue';document.documentElement.dataset.hive=S.hive;
  paint();
  document.querySelectorAll('[data-t]').forEach(t=>{t.id='tb-'+t.dataset.t;table(t.id,...B.tables[t.dataset.t])});
  document.querySelectorAll('main article>h3').forEach(h=>{const i=spot(h.textContent);if(!i)return;const a=h.parentNode;a.className='has';a.innerHTML=`<span class="slot">${i}</span><div>${a.innerHTML}</div>`});
  const mi=([k,n],i=1)=>`<li><a href="#${k}">${i&&ic(NI[k]||IX[k])||''}<span>${esc(n)}</span></a></li>`,box=(h,t,open)=>`<details${open?' open':''}><summary>${h}</summary>${t}</details>`;
  $('menu').innerHTML=box('Navigation',`<ul>${[['home','Main page'],['new','Start here'],['quests','Questlines'],...ROUND,['values','Trading values'],['beequip-prices','Beequip prices'],['a-z','All articles']].map(x=>mi(x)).join('')}</ul>`,1)
    +box('Stage guides',STAGES.map(([k,n])=>`<ul>${mi([k,n])}<li><ul>${ST[k].steps.map((x,i)=>`<li><a href="#${k}-${i+1}"><span>${gate(x)}: ${esc(x.t)}</span></a></li>`).join('')}</ul></li></ul>`).join(''),1)
    +box('Hives and gear',`<ul>${TOOLS.map(x=>mi(x)).join('')}</ul>`,1)
    +GRP.map(([t,h])=>box(h,`<ul>${QL.filter(l=>l.st===t).map(l=>`<li><a href="#q-${l.k}">${ic(l.i)}<span>${esc(l.n)}</span></a></li>`).join('')}</ul>`,t==='main')).join('')
    +box('Topic guides',`<ul>${GUI.map(x=>mi(x)).join('')}</ul>`)+box('Reference lists',`<ul>${REF.map(x=>mi(x)).join('')}</ul>`);
  const link1=([k,n])=>`<a href="#${k}">${ic(NI[k])}<span>${n}</span></a>`;
  $('tabs').innerHTML=link1(['home','Home'])+link1(['new','Start here'])+link1(['quests','Quests'])+'<hr>'+TOOLS.map(link1).join('')+'<hr>'+ROUND.map(link1).join('');
  $('dock').innerHTML=STAGES.map(link1).join('')+'<button id="dockfind"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg>Search</button>';
  /* on phones the title bar slides away, so this brings the search box back */
  $('dockfind').onclick=e=>{e.stopPropagation();$('top').classList.add('open');$('find').focus({preventScroll:true});$('find').select();if($('find').value)$('find').dispatchEvent(new Event('input'))};
  document.addEventListener('click',e=>{if(!e.target.closest('#top .find'))$('top').classList.remove('open')});addEventListener('hashchange',()=>$('top').classList.remove('open'));
  document.addEventListener('click',e=>{const b=e.target.closest('#rep');if(!b)return;const u=location.href;window.open(REPORT.replace('PAGE',encodeURIComponent(u)),'_blank','noopener');navigator.clipboard?.writeText(u).then(()=>{b.textContent='Page link copied';setTimeout(()=>b.textContent='Something wrong?',6000)},()=>{})});
  document.addEventListener('click',e=>{const z=e.target.closest('[data-zone]');if(z)$(z.dataset.zone).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});});
  document.querySelectorAll('[data-src]').forEach(p=>p.innerHTML=B.stageNote+'<br><br>The roads follow <a href="https://www.youtube.com/watch?v=X93uwCcBlU0">Decco BSS, what to buy from 0 to 35 bees</a>, and <a href="https://www.youtube.com/watch?v=qWUPWk4Y6rc">Pulsar, getting out of early and mid game</a>. We read the full transcripts of guides by Banana, vranovcak and Yarikz. For the others we read the descriptions and chapter lists. The exact order comes from the gear charts in the first three guides here. Sources: '+B.stageSrc.map(([t,u,n])=>`<a href="${u}">${t}</a> ${n}`).join('; ')+'.');
  $('keep').innerHTML=KEEP.map(([n,t])=>`<li><span class="slot">${ic(n)}</span><span><b>${n}</b>${t}</span></li>`).join('');
  document.querySelectorAll('[data-secs]').forEach(n=>n.innerHTML=[...n.parentNode.querySelectorAll('[data-n]')].map((b,i)=>{b.id=n.parentNode.dataset.view+'-s'+i;return`<button data-zone="${b.id}"><b>${esc(b.dataset.n)}</b></button>`}).join(''));
  document.querySelectorAll('[data-vt]').forEach(d=>{const t=d.dataset.vt,a=B.vlib.filter(v=>v[6][0]===t||v[6].includes(t)),p=a.slice(-6);d.innerHTML=`<h2>Video guides</h2><div class="vids">${p.map(v=>`<p class="src"><a href="https://www.youtube.com/watch?v=${v[0]}">${esc(v[1])}</a><br><span class="muted">YouTube, ${esc(v[2])}</span></p>`).join('')}</div><button class="btn" data-topic="${t}">All ${a.length} videos on this</button>`});
  document.querySelectorAll('[data-vid]').forEach(d=>d.innerHTML=vids(d.dataset.vid));
  $('logo2').innerHTML=bee('Basic Bee');pickers();
  addEventListener('hashchange',show);show()}
window.claude?.hot?.snapshot?.(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}

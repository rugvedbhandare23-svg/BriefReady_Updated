const MO='jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';
const DY='mon|tues?|wed(?:nes)?|thurs?|fri|sat(?:ur)?|sun';
const R=(s,f='gi')=>new RegExp(s,f);
const D={
scope:{l:'Pages / screens',w:5,c:R('\\b(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|single)[- ]?(?:main |core |more |basic )?(?:pages?|screens?|sections?)\\b|\\b(?:landing page|one-pager|homepage)\\b'),v:R('\\b(?:\\d+|one|two|three|four)\\s*(?:or|to|-|–)\\s*\\d+\\s*(?:pages?|screens?|sections?)\\b'),vq:t=>`“${t}” is a range, not a fixed count. How many pages or screens should be in scope?`,q:'How many pages or screens do you need, and what is each one for?',r:'A 3-page site and a 12-page site are priced and scheduled very differently.'},
features:{l:'Features',w:5,f:1,q:'What must the product do on day one, and what can wait?',r:'Unlisted features turn into surprise work after the quote.'},
content:{l:'Content & assets',w:4,c:R('\\b(?:you|i|we|client|they)(?:[\'’]?ll| will| shall| can)?\\s+(?:provide|supply|send|write|handle|prepare|create|share|mail|email)\\b[^.,;!?\\n]*|\\b(?:photos?|pics?|images|copy|content|text|logo|designs?|wireframes?)\\b[^.,;!?\\n]{0,24}\\b(?:provided|supplied|written|handled)\\s+by\\s+(?:us|me|you|client|they)\\b|\\b(?:photos?|pics?|images|copy|content|text|logo)\\b[^.,;!?\\n]{0,20}\\bready\\b[^.,;!?\\n]{0,20}\\b(?:send|share|mail|email)\\b'),v:R('\\b(?:designs?|mockups?|logos?|photos?|pics?|images|copy|content|text|branding|wireframes?)\\b'),sv:1,vq:t=>`You mention “${t}”. Who supplies it, in what form, and by when?`,q:'Who provides the text, images and logo, and by when?',r:'Late or missing content is the most common cause of delay.'},
deadline:{l:'Deadline',w:5,c:R(`\\b(?:by|before|due|until)\\s+(?:the\\s+)?(?:next\\s+)?(?:(?:${DY})(?:day)?\\b|\\d{1,2}(?:st|nd|rd|th)?\\s+(?:of\\s+)?(?:${MO})\\b|(?:${MO})\\s+\\d{1,2}\\b|end of (?:the )?(?:week|month|${MO})\\b)|\\b(?:${MO})\\s+\\d{1,2}(?:st|nd|rd|th)?\\b|\\bin\\s+(?:\\d+|a|one|two|three|four|five|six)\\s+(?:days?|weeks?|wks?|months?)\\b|\\bwithin\\s+\\d+\\s+(?:days?|weeks?|wks?|months?)\\b|\\b\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}\\b|(?<!(?:share|send)\\s+(?:it|them)\\s+)\\btomorrow\\b|\\bend of (?:the )?(?:week|month|${MO})\\b`),v:R('\\b(?:asap|as soon as possible|quickly|quick|super fast|fast|soon|urgent(?:ly)?|immediately|right away|rush(?: job)?|(?:eom|end of (?:the )?(?:week|month)|tomorrow)\\s+or\\s+(?:maybe|perhaps|later|early)[^.,;!?\\n]*)\\b'),sv:1,vq:t=>`What exact date does this need to be finished by? “${t}” isn’t a date.`,q:'What is the deadline, as a date?',r:'Without a date, “soon” means something different to each side.'},
budget:{l:'Budget',w:3,c:R('[$€£₹~]\\s?\\d[\\d,.]*\\s?k?(?:\\s*[-–]\\s*[$€£₹]?\\s?\\d[\\d,.]*\\s?k?)?|\\b(?:usd|eur|inr|rs\\.?)\\s?\\d[\\d,.]*\\s?k?\\b|\\b\\d[\\d,.]*\\s?k?\\s*(?:usd|eur|inr|rs\\.?|dollars|rupees)\\b|\\b(?:budget|under|max|around|about)\\b[^.,;\\n]{0,20}?\\d[\\d,.]*\\s?k\\b(?!\\s*(?:users?|visitors?|downloads?|customers?|followers?|views?|pages?|items?))'),v:R('\\b(?:cheap|affordable|low[- ]cost|reasonable|budget[- ]friendly|tight budget|budget (?:is |kinda )?(?:tight|low|limited|small)|no crazy price)\\b'),sv:1,vq:t=>`What is the budget as a number or range? “${t}” can’t be quoted against.`,q:'What budget range do you have in mind?',r:'Scope that doesn’t fit the budget is found out too late.'},
design:{l:'Look & feel',w:3,c:R('\\b(?:like|similar to|inspired by)\\s+(?:the\\s+)?[\\w-]+\\.[a-z]{2,}\\b|\\b(?:brand colou?rs?|brand palette|colou?r palette|style ?guide|brand guidelines|figma)\\b|#[0-9a-f]{6}\\b'),v:R('\\b(?:modern|clean|sleek|minimal(?:ist)?|nice|beautiful|professional|attractive|stylish|fresh|cool|simple|elegant|premium|user[- ]friendly|intuitive|polished|eye[- ]catching)\\b|\\b(?:like|similar to|inspired by)\\s+(?!a\\b|an\\b|the\\b|this\\b|that\\b)[\\w-]+'),vq:t=>/^(like|similar|inspired)/i.test(t)?`“${t}” is a reference. Which parts should be copied: look, features or flow?`:`“${t}” means different things to different people. Can you share two or three sites you like, or your brand colours?`,q:'Do you have brand colours, a logo or example sites we should follow?',r:'Taste can’t be inferred, and redesign rounds are costly.'},
platform:{l:'Platform / tech',w:3,c:R('\\b(?:wordpress|shopify|wix|squarespace|webflow|react|next\\.?js|vue|angular|laravel|django|flutter|react native|html|ios|android|mobile app|web ?app|woocommerce)\\b'),q:'Is there a platform or tech stack you need, or may I choose?',r:'The platform decides cost, hosting and who can edit the site later.'},
audience:{l:'Audience',w:3,c:R('\\b(?:for|target(?:ing)?|aimed at|audience(?: is)?)\\s+(?:our |my |the |local |young |small )?(?:customers|clients|students|users|visitors|patients|parents|families|members|shoppers|developers|businesses|tourists|teachers|volunteers)\\b[^.;\\n]*|\\b(?:volunteers|members|customers|clients|students|patients|parents)\\b[^.;\\n]{0,20}\\bwill use it\\b'),q:'Who will use it, and what should they be able to do?',r:'Design and features should follow the real user.'},
done:{l:'Definition of done',w:4,c:R('\\b(?:done when|complete when|accepted when|acceptance criteria|sign[- ]?off|definition of done|success (?:means|is))\\b[^.;\\n]*'),q:'What must be true for you to call this finished and accepted?',r:'Without it, “finished” can be argued forever.'},
revisions:{l:'Revisions',w:2,c:R('\\b(?:\\d+|one|two|three|four|unlimited)\\s+(?:rounds? of\\s+)?(?:revisions?|edits?|rounds?)\\b'),q:'How many rounds of revisions are included?',r:'Open-ended changes quietly erase the margin.'},
hosting:{l:'Hosting & domain',w:2,c:R('\\b(?:i|we|you|client)(?:[\'’]?ll| will)?\\s+(?:already\\s+)?(?:have|own|got|will buy|will provide|buy|provide|deploy on)\\s+(?:a |the |our |my )?(?:own\\s+)?(?:domain|hosting)(?:\\s+sorted)?\\b[^.;\\n]*|\\balready\\s+(?:have|own)\\s+(?:a |the |our |my )?(?:domain|hosting)\\b|\\b(?:domain|hosting)\\s+(?:is\\s+)?(?:already\\s+)?(?:bought|owned|sorted|handled|set ?up)(?:\\s+by\\s+(?:us|me|client))?\\b'),v:R('\\b(?:hosting|domain|deploy(?:ed|ment)?)\\b'),sv:1,vq:t=>`You mention “${t}”. Who sets it up and who pays?`,q:'Who provides and pays for the domain and hosting?',r:'Launch day stalls if nobody owns this.'},
payment:{l:'Payment terms',w:2,c:R('\\b(?:\\d+\\s?%|half)\\s*(?:upfront|advance|deposit)|\\b(?:upfront|deposit|milestones?|hourly|fixed[- ]price)\\b'),q:'How and when will payment be made (deposit, milestones)?',r:'Agreeing terms first avoids awkward chasing later.'},
other:{l:'Other unclear wording',w:1}
};
const FE=[['login|sign[- ]?up|user accounts?|authentication','User accounts'],['payments?|checkout|stripe(?!\\.[a-z]{2,})|paypal|cart|online store|e-?commerce|online order(?:ing|s)?','Payments / ordering'],['booking|appointments?|reservations?|scheduling','Booking'],['blog|news section','Blog'],['contact form|contact us|enquiry form','Contact form'],['cms|admin (?:panel|dashboard)','Admin / CMS'],['search','Search'],['dashboard|analytics','Dashboard'],['multi[- ]?lingual|translations?','Multiple languages'],['newsletter|mailing list','Newsletter signup'],['seo','SEO'],['gallery|portfolio','Gallery / portfolio'],['live chat|chatbot','Chat'],['animations?','Animations'],['responsive|mobile[- ]friendly','Responsive layout'],['menu','Menu page']];
// Second word list: informal and mixed-language (Hinglish) phrases marked Confirmed or Unclear.
const HINGLISH=[
 {d:'scope',s:'unclear',re:R('\\b(?:do\\s*[- ]?teen|ek\\s*[- ]?do|thoda\\s+bahut|kuch)\\s+(?:pages?|screens?)\\b'),q:t=>`“${t}” is approximate. How many exact pages or screens do you need?`},
 {d:'scope',s:'confirmed',re:R('\\b(?:ek|do|teen|chaar|char|paanch|panch|chhe|saat|aath)\\s+(?:pages?|screens?|landing\\s+page)\\b')},
 {d:'content',s:'confirmed',re:R('\\b(?:photos?|pics?|logo|content|copy|text|images?)\\b[^.;\\n]{0,24}\\b(?:main|mein|hum|client)?\\s*(?:bhej\\s+dunga|bhejunga|bhej\\s+denge|denge|dunga|share\\s+kar\\s+dunga|likh\\s+dena)\\b')},
 {d:'deadline',s:'confirmed',re:R(`\\b(?:(?:next|this)\\s+(?:week|month|${DY}(?:day)?)|kal|parso|aaj|mahine ke end|(?:is\\s+)?month\\s+end|(?:\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:${MO})(?:\\s+\\d{1,2})?|(?:\\d+|a|one|two|three|four|five|six|ek|do|teen)\\s+(?:days?|weeks?|wks?|months?|din|haft[ea]))\\s+tak\\b|\\b(?:\\d+|ek|do|teen|chaar)\\s+(?:days?|weeks?|wks?|months?|din|haft[ea])\\s+ke\\s+andar\\b`)},
 {d:'deadline',s:'unclear',re:R('\\b(?:asap\\s+bhai|thoda\\s+(?:jaldi|fast|urgent)|jaldi(?:\\s+se|\\s+hi)?|fatafat|turant|abhi\\s+ke\\s+abhi|jitna\\s+jaldi)\\b')},
 {d:'budget',s:'confirmed',re:R('\\b\\d[\\d,.]*\\s?k(?:\\s*[-–]\\s*\\d[\\d,.]*\\s?k)?\\s*(?:ke\\s+(?:around|aaspas|beech|andar)|tak|fixed|budget)\\b|\\b\\d[\\d,.]*\\s?(?:hazaar|hazar|lakh|lac)\\b|\\bbudget\\s+(?:around\\s+)?\\d[\\d,.]*\\s?k(?:\\s*[-–]\\s*\\d[\\d,.]*\\s?k)?\\b')},
 {d:'budget',s:'unclear',re:R('\\b(?:budget\\s+(?:kam|tight|low|limited|chhota)\\s*(?:hai)?|kam\\s+budget|sasta|zyada\\s+(?:mehenga|mahanga|kharcha)\\s*(?:mat|nahi|na)?|bina\\s+zyada\\s+kharche)\\b')},
 {d:'design',s:'confirmed',re:R('\\b[\\w-]+\\.[a-z]{2,}\\s+(?:jaisa|jaise|type|ki\\s+tarah)\\b')},
 {d:'design',s:'unclear',re:R('\\b(?:kuch\\s+aisa|mast|badhiya|accha|achha|sundar|badiya|attractive\\s+sa|simple\\s+sa|clean\\s+sa)\\b|\\b[\\w-]+\\s+jaisa\\b')},
 {d:'audience',s:'confirmed',re:R('\\b(?:customers|clients|students|users|patients|parents|members|shoppers|ladies|bachhon|teachers|tourists)\\s+(?:ke\\s+liye|k\\s+liye)\\b')},
 {d:'revisions',s:'confirmed',re:R('\\b\\d+\\s*(?:baar|bar|rounds?)\\s+(?:changes?|edits?|revisions?)\\b')},
 {d:'hosting',s:'confirmed',re:R('\\b(?:domain|hosting)\\s+(?:mere|hamare|apne|client\\s+ke)\\s+paas\\s+(?:hai|h)\\b')},
 {d:'payment',s:'confirmed',re:R('\\b(?:half|aadha|adha|\\d+\\s?%)\\s+(?:advance|upfront)(?:\\s+de\\s+dunga)?\\b|\\badvance\\s+de\\s+dunga\\b')},
 {d:'other',s:'unclear',re:R('\\b(?:wagaira|vagaira|waghera|baad\\s+mein|thoda|kuch|dekh\\s+lena|dekhte\\s+hain|etc\\s+wagaira)\\b')}
];
const SAMPLES=['Build a modern website quickly',
'Hi! I run a bakery in Pune. We need a 5-page website (home, menu, about, gallery, contact) with online ordering and a contact form, ready by 20 March. I’ll send the photos and logo, you write the copy. Budget around ₹40,000. Something clean, like ruchi.in. WordPress is fine. 2 rounds of revisions.',
'hey can u build me an app like uber for dog walkers?? needs to be simple n fast, i have some designs somewhere, launch asap. budget is tight. maybe also a website later etc'];
let src='',F=[],Q=[],ans={},ed={},flt='all',typ='Project';
const $=id=>document.getElementById(id);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SL={confirmed:'Confirmed',unclear:'Unclear',missing:'Missing'};
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1400)}
async function copy(t){try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(_){}a.remove()}toast('Copied')}

function analyze(text){
 src=text;F=[];ans={};ed={};let n=0;
 const add=(dim,status,raw,idx,o={})=>{let q=raw.trim().replace(/[.,;:]+$/,'').slice(0,90),i=idx;if(idx!=null){i=idx+raw.length-raw.trimStart().length;if(F.some(f=>f.idx!=null&&i<f.idx+f.quote.length&&f.idx<i+q.length))return}
  F.push({id:'f'+(++n),dim,status,quote:status==='missing'?'':q,idx:i,label:o.label||D[dim].l,q:o.q||''})};
 for(const k in D){const d=D[k];if(k==='other')continue;let found=false,unc=false;
  const hConf=HINGLISH.filter(h=>h.d===k&&h.s==='confirmed');
  const hUnc=HINGLISH.filter(h=>h.d===k&&h.s==='unclear');
  if(k==='scope'){
   for(const h of hUnc)for(const m of src.matchAll(h.re)){const b=F.length;add(k,'unclear',m[0],m.index,{q:(h.q||d.vq)(m[0].trim())});if(F.length>b)unc=true}
   if(d.v)for(const m of src.matchAll(d.v)){const b=F.length;add(k,'unclear',m[0],m.index,{q:d.vq(m[0].trim())});if(F.length>b)unc=true}}
  if(d.f){for(const[re,lb]of FE){const m=src.match(R('\\b(?:'+re+')\\b','i'));if(m){add(k,'confirmed',m[0],m.index,{label:lb});found=true}}}
  if(d.c)for(const m of src.matchAll(d.c)){const b=F.length;add(k,'confirmed',m[0],m.index);if(F.length>b)found=true}
  for(const h of hConf)for(const m of src.matchAll(h.re)){const b=F.length;add(k,'confirmed',m[0],m.index);if(F.length>b)found=true}
  if(k!=='scope'&&!(d.sv&&found)){
   if(d.v)for(const m of src.matchAll(d.v)){const b=F.length;add(k,'unclear',m[0],m.index,{q:d.vq(m[0].trim())});if(F.length>b)unc=true}
   for(const h of hUnc)for(const m of src.matchAll(h.re)){const b=F.length;add(k,'unclear',m[0],m.index,{q:(h.q||d.vq)(m[0].trim())});if(F.length>b)unc=true}}
  if(!found&&!unc)add(k,'missing','',null,{q:d.q})}
 let c=0;for(const m of src.matchAll(R('\\b(?:etc\\b\\.?|(?:and so on|a few|some|several|many|a lot of|stuff|things|maybe|probably|somehow|whatever|later|somewhere)\\b)'))){if(c>=6)break;const b=F.length;add('other','unclear',m[0],m.index,{q:`What exactly does “${m[0].trim()}” include? Please list the items.`});if(F.length>b)c++}
 for(const h of HINGLISH.filter(x=>x.d==='other'))for(const m of src.matchAll(h.re)){if(c>=6)break;const b=F.length;add('other','unclear',m[0],m.index,{q:`What exactly does “${m[0].trim()}” include? Please list the items.`});if(F.length>b)c++}
 const t=src.match(R('\\b(?:web ?site|landing page|web app|mobile app|app|online store|portfolio|logo|dashboard|e-?commerce|blog|game|chatbot|plugin)\\b','i'));typ=t?t[0][0].toUpperCase()+t[0].slice(1).toLowerCase():'Project';
 const seen=new Set();Q=[];
 for(const f of F){if(f.status==='confirmed')continue;const text=f.status==='missing'?D[f.dim].q:f.q;if(seen.has(text))continue;seen.add(text);Q.push({id:'q'+Q.length,dim:f.dim,text,quote:f.quote,why:f.status==='missing'?D[f.dim].r:'',w:D[f.dim].w,ms:f.status==='missing'?1:0})}
 Q.sort((a,b)=>b.w-a.w||b.ms-a.ms);Q.forEach((q,i)=>q.id='q'+i);Q=Q.slice(0,8);
}
const dimQ=k=>Q.filter(q=>q.dim===k);
const dimAns=k=>dimQ(k).filter(q=>(ans[q.id]||'').trim());
function dimScore(k){const fs=F.filter(f=>f.dim===k);const conf=fs.some(f=>f.status==='confirmed'),unc=fs.some(f=>f.status==='unclear');const qs=dimQ(k),a=dimAns(k);
 if(qs.length&&a.length===qs.length)return 1;let b=conf&&!unc?1:conf?.6:unc?.25:0;if(a.length)b=Math.max(b,.6);return b}
function val(k){const parts=[...new Set(F.filter(f=>f.dim===k&&f.status==='confirmed').map(f=>'“'+f.quote+'”'))];
 const a=dimAns(k).map(q=>ans[q.id].trim()+' (client answer)');const all=[...parts,...a];
 const hint=F.filter(f=>f.dim===k&&f.status==='unclear').map(f=>'“'+f.quote+'”');
 return{text:all.length?all.join('; '):'To be confirmed',ok:all.length>0,hint:hint.length&&!a.length?'Request says '+hint.join(', ')+', which is not specific enough.':''}}
const fv=k=>ed['f:'+k]??val(k).text;
function checklist(){const L=[];
 for(const f of F.filter(f=>f.dim==='features'&&f.status==='confirmed'))L.push(`- [ ] ${f.label}: “${f.quote}”`);
 for(const k of['scope','platform','content','deadline','design','revisions']){const v=val(k);L.push(v.ok?`- [ ] ${D[k].l}: ${v.text}`:`- [ ] To be confirmed: ${D[k].l.toLowerCase()}`)}
 if(!F.some(f=>f.dim==='features'&&f.status==='confirmed'))L.push('- [ ] To be confirmed: features');
 const v=val('done');L.push(v.ok?`- [ ] Done when: ${v.text}`:'- [ ] To be confirmed: definition of done');return L.join('\n')}
const clv=()=>ed.cl??checklist();
function briefMd(){const ks=Object.keys(D).filter(k=>k!=='other');
 return`# Project brief: ${typ}\n\nDraft from the client’s pasted request. Items marked To be confirmed have not been agreed.\n\n## Details\n${ks.map(k=>`- **${D[k].l}:** ${fv(k)}`).join('\n')}\n\n## Deliverables checklist\n${clv()}\n\n## Original request\n${src.split('\n').map(l=>'> '+l).join('\n')}\n`}

function renderMarks(){const sp=F.filter(f=>f.idx!=null).sort((a,b)=>a.idx-b.idx);let o='',p=0;
 for(const f of sp){o+=esc(src.slice(p,f.idx))+`<mark class="${f.status}" data-f="${f.id}" tabindex="0">${esc(src.slice(f.idx,f.idx+f.quote.length))}</mark>`;p=f.idx+f.quote.length}
 $('orig').innerHTML=o+esc(src.slice(p));
 const qf=F.filter(f=>f.quote),ok=qf.filter(f=>src.includes(f.quote)).length;
 $('prov').textContent=`✓ Provenance check: ${ok} of ${qf.length} quotes found word for word in your request. Nothing invented.`}
function renderFinds(){const cnt=s=>F.filter(f=>f.status===s).length;
 $('chips').innerHTML=[['all','All '+F.length],['confirmed','Confirmed '+cnt('confirmed')],['unclear','Unclear '+cnt('unclear')],['missing','Missing '+cnt('missing')]].map(([k,t])=>`<button class="s" data-flt="${k}" aria-pressed="${flt===k}">${t}</button>`).join('');
 const ord={unclear:0,missing:1,confirmed:2};
 $('finds').innerHTML=F.filter(f=>flt==='all'||f.status===flt).sort((a,b)=>ord[a.status]-ord[b.status]).map(f=>{
  const note=f.status==='missing'?D[f.dim].r:f.status==='unclear'?'Not specific enough to build from.':'Stated in the request.';
  return`<div class="f ${f.status}" id="c-${f.id}"><span class="pill ${f.status}">${SL[f.status]}</span> <b>${esc(f.label)}</b>${f.quote?`<q>“${esc(f.quote)}”</q>`:''}<div class="n">${esc(note)}</div></div>`}).join('')}
function readiness(){const ks=Object.keys(D).filter(k=>k!=='other');const tot=ks.reduce((s,k)=>s+D[k].w,0),got=ks.reduce((s,k)=>s+D[k].w*dimScore(k),0);return Math.round(got/tot*100)}
function renderScore(){const p=readiness();
 $('score').textContent=p+'%';$('barf').style.width=p+'%';
 $('verdict').textContent=p<50?'Not ready to quote. Key decisions are open.':p<80?'Quote with caveats. A few decisions are still open.':'Ready to quote.'}
function renderQs(){$('qs').innerHTML=Q.length?Q.map((q,i)=>{const a=ans[q.id]||'';return`<div class="q${a.trim()?' done':''}" id="${q.id}"><div class="t">${i+1}. ${esc(q.text)} <span class="pill ${q.w>=4?'missing':q.w>=3?'unclear':'confirmed'}">${q.w>=4?'High':q.w>=3?'Medium':'Low'}</span></div>${q.quote?`<div class="n">You wrote: “${esc(q.quote)}”</div>`:`<div class="n">${esc(q.why)}</div>`}<input type="text" data-q="${q.id}" aria-label="Client’s answer to question ${i+1}" placeholder="Client’s answer (optional)" value="${esc(a)}" style="margin-top:6px"></div>`}).join(''):'<p class="n">No open questions. Every key decision is stated in the request.</p>'}
function renderBrief(){const ks=Object.keys(D).filter(k=>k!=='other');
 $('fields').innerHTML=ks.map(k=>{const v=val(k),cur=fv(k);return`<div class="fld ${cur==='To be confirmed'?'tbc':''}"><label for="fd-${k}"><span class="pill ${v.ok?'confirmed':'missing'}">${v.ok?'Confirmed':'To confirm'}</span>${D[k].l}</label><textarea id="fd-${k}" data-k="${k}" rows="1">${esc(cur)}</textarea>${v.hint?`<div class="n">${esc(v.hint)}</div>`:''}</div>`}).join('');
 $('cl').value=clv();grow()}
function grow(){document.querySelectorAll('.fld textarea').forEach(t=>{t.style.height='auto';t.style.height=t.scrollHeight+2+'px'})}
function renderAll(){$('out').classList.remove('hide');$('orig').closest('.card');renderMarks();renderFinds();renderScore();renderQs();renderBrief()}

function buildAnswerSheet(){
 const rows=Q.map((q,i)=>{
  const pri=q.w>=4?'High':q.w>=3?'Medium':'Low';
  const cls=q.w>=4?'hi':q.w>=3?'md':'lo';
  const note=q.quote?`You wrote: “${esc(q.quote)}”`:esc(q.why);
  return`<div class="item"><label for="a${i+1}"><span class="num">${i+1}.</span> ${esc(q.text)} <span class="pill ${cls}">${pri}</span></label><div class="note">${note}</div><textarea id="a${i+1}" data-idx="${i+1}" data-q="${esc(q.text)}" rows="2" placeholder="Type your answer here…"></textarea></div>`;
 }).join('\n');
 const excerpt=src.trim().slice(0,1200);
 return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Project questions — ${esc(typ)}</title>
<style>
:root{--bg:#eef1f5;--panel:#fff;--ink:#16202e;--mute:#5b687a;--line:#d6dce5;--btn:#1f3a5f;--ok:#14795a;--okbg:#d8f0e6;--hi:#b3392f;--hibg:#f9dcd8;--md:#9a5f00;--mdbg:#fbe9c4}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.w{max-width:720px;margin:0 auto;padding:24px 16px 48px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:18px;margin-bottom:14px}
h1{font:600 28px/1.2 Georgia,serif;margin:0 0 6px}
.sub{color:var(--mute);margin:0 0 12px;font-size:15px}
.item{border:1px solid var(--line);border-radius:8px;padding:12px;margin:10px 0;background:var(--panel)}
label{display:block;font-weight:600;margin-bottom:3px}
.note{color:var(--mute);font-size:14px;margin-bottom:8px}
.pill{display:inline-block;font-size:11px;font-weight:700;border-radius:99px;padding:1px 8px;vertical-align:middle;margin-left:4px}
.pill.hi{background:var(--hibg);color:var(--hi)}.pill.md{background:var(--mdbg);color:var(--md)}.pill.lo{background:var(--okbg);color:var(--ok)}
textarea{width:100%;font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:9px 10px;resize:vertical}
textarea:focus-visible,button:focus-visible{outline:2px solid var(--btn);outline-offset:2px}
.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}
button{font:600 14px system-ui,sans-serif;border-radius:8px;padding:10px 16px;cursor:pointer;border:1px solid var(--btn);background:var(--btn);color:#fff}
button.g{background:transparent;color:var(--ink);border-color:var(--line)}
.msg{font-size:14px;color:var(--ok);font-weight:600}
details{font-size:14px;color:var(--mute)}details blockquote{margin:8px 0 0;padding:8px 12px;border-left:3px solid var(--line);white-space:pre-wrap}
#outbox{margin-top:10px;font-size:13px;background:var(--bg)}
.hide{display:none}
@media print{body{background:#fff}.w{padding:0}.card{border:none;padding:0}.noprint{display:none!important}textarea{background:#fff;border:1px solid #999;min-height:54px}.item{break-inside:avoid}}
</style>
</head>
<body>
<div class="w">
<div class="card">
<h1>Questions for your ${esc(typ.toLowerCase())}</h1>
<p class="sub">Fill in what you know below (leave anything unsure blank), then click <strong>Copy my answers</strong> and paste the reply back in chat or email.</p>
${excerpt?`<details><summary>View original request</summary><blockquote>${esc(excerpt)}${src.length>1200?'…':''}</blockquote></details>`:''}
</div>
<form id="f">
${rows}
<div class="card noprint">
<div class="row" style="margin-top:0">
<button type="button" id="copyBtn">Copy my answers</button>
<button type="button" class="g" onclick="window.print()">Print / Save PDF</button>
<span id="msg" class="msg" role="status" aria-live="polite"></span>
</div>
<textarea id="outbox" class="hide" readonly rows="8" aria-label="Formatted answers to copy"></textarea>
</div>
</form>
</div>
<script>
const build=()=>{const lines=[];document.querySelectorAll('textarea[data-idx]').forEach(t=>{const v=t.value.trim();if(v){lines.push('Q'+t.dataset.idx+': '+t.dataset.q+'\\nA'+t.dataset.idx+': '+v)}});return lines.join('\\n\\n')};
document.getElementById('copyBtn').onclick=async()=>{
 const txt=build(),msg=document.getElementById('msg'),box=document.getElementById('outbox');
 if(!txt){msg.textContent='Fill in at least one answer first.';return}
 box.value=txt;box.classList.remove('hide');
 try{await navigator.clipboard.writeText(txt);msg.textContent='Copied! Paste this back into chat or email.'}
 catch(e){box.select();try{document.execCommand('copy');msg.textContent='Copied! Paste this back into chat or email.'}catch(_){msg.textContent='Select and copy the box below.'}}
};
document.querySelectorAll('textarea[data-idx]').forEach(t=>t.addEventListener('input',()=>{t.style.height='auto';t.style.height=t.scrollHeight+2+'px'}));
<\/script>
</body>
</html>`;
}

function parseClientAnswers(raw){
 const text=String(raw||'').replace(/\r\n/g,'\n').trim();
 if(!text||!Q.length)return 0;
 let mapped=0;
 const qaRe=/(?:^|\n)\s*A\s*(\d+)\s*[:.)]\s*([\s\S]*?)(?=(?:\n\s*(?:Q|A)\s*\d+\s*[:.)])|$)/gi;
 let m,foundQA=false;
 while((m=qaRe.exec(text))!==null){
  foundQA=true;
  const idx=parseInt(m[1],10)-1,val=m[2].trim();
  if(idx>=0&&idx<Q.length&&val){ans[Q[idx].id]=val;mapped++}
 }
 if(!foundQA){
  const numRe=/(?:^|\n)\s*(\d+)\s*[.):]\s*([\s\S]*?)(?=(?:\n\s*\d+\s*[.):])|$)/g;
  while((m=numRe.exec(text))!==null){
   const idx=parseInt(m[1],10)-1,val=m[2].trim();
   if(idx>=0&&idx<Q.length&&val){ans[Q[idx].id]=val;mapped++}
  }
 }
 if(mapped>0)delete ed.cl;
 return mapped;
}

$('go').onclick=()=>{const t=$('src').value.trim();if(!t){toast('Paste a request first');return}analyze(t);flt='all';$('paste-in').value='';$('paste-msg').textContent='';$('paste-box').classList.add('hide');$('pa').setAttribute('aria-expanded','false');renderAll();$('out').scrollIntoView({behavior:'smooth'})};
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{$('src').value=SAMPLES[b.dataset.s];$('go').click()});
document.addEventListener('click',e=>{const m=e.target.closest('mark[data-f]');if(m&&m.dataset.f){flt='all';renderFinds();const c=$('c-'+m.dataset.f);c.scrollIntoView({behavior:'smooth',block:'center'});c.classList.add('hl');setTimeout(()=>c.classList.remove('hl'),1500)}
 const f=e.target.closest('[data-flt]');if(f){flt=f.dataset.flt;renderFinds()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('mark[data-f]'))e.target.click()});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.q){ans[t.dataset.q]=t.value;t.closest('.q')?.classList.toggle('done',!!t.value.trim());for(const k in ed)if(k==='cl')delete ed.cl;renderScore();renderBrief()}
 else if(t.dataset.k){ed['f:'+t.dataset.k]=t.value;t.style.height='auto';t.style.height=t.scrollHeight+2+'px';t.parentNode.classList.toggle('tbc',t.value.trim()==='To be confirmed')}
 else if(t.id==='cl')ed.cl=t.value});
$('cq').onclick=()=>{if(!Q.length){toast('Nothing to ask');return}copy(`Hi, thanks for sending this over. Before I start, I need to confirm a few things so we both expect the same result:\n\n${Q.map((q,i)=>`${i+1}. ${q.text}`).join('\n')}\n\nOnce I have these I can send a clear scope and quote.`)};
$('es').onclick=()=>{if(!Q.length){toast('No open questions to export');return}const blob=new Blob([buildAnswerSheet()],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='client-answer-sheet.html';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Answer sheet downloaded')};
$('pa').onclick=()=>{const box=$('paste-box'),open=box.classList.contains('hide');box.classList.toggle('hide',!open);$('pa').setAttribute('aria-expanded',String(open));$('paste-msg').textContent='';if(open)$('paste-in').focus()};
$('cancel-ans').onclick=()=>{$('paste-box').classList.add('hide');$('pa').setAttribute('aria-expanded','false')};
$('apply-ans').onclick=()=>{const raw=$('paste-in').value,n=parseClientAnswers(raw);if(!n){$('paste-msg').textContent='Could not match answers. Use Q1/A1 format or a numbered list (1. ...).';return}renderQs();renderScore();renderBrief();$('paste-msg').textContent=`Mapped ${n} of ${Q.length} answer${n===1?'':'s'} — brief updated.`;toast(`Applied ${n} answer${n===1?'':'s'}`)};
$('cb').onclick=()=>copy(briefMd());
$('dl').onclick=()=>{const a=document.createElement('a');a.href='data:text/markdown;charset=utf-8,'+encodeURIComponent(briefMd());a.download='project-brief.md';document.body.appendChild(a);a.click();a.remove()};
$('rs').onclick=()=>{ed={};renderBrief();toast('Edits reset')};


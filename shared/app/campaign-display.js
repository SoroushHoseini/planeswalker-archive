/* Shared campaign display helpers. Source rules keep their variable tokens;
   only the rendered text changes. Never evaluate arbitrary expressions. */
(function(root){
'use strict';
const normalize=k=>String(k).toLowerCase().replace(/[^a-z0-9]/g,'');
const signed=n=>Number(n)>=0?'+'+n:String(n);
const aliases={spelldc:'spellDC',spellsavedc:'spellDC',spellattack:'spellAttack',spellattackbonus:'spellAttack',spellattackmodifier:'spellAttack',authorityoffense:'authorityOffense',authoritydefense:'authorityDefense',proficiency:'proficiencyBonus',pb:'proficiencyBonus',proficiencybonus:'proficiencyBonus',ac:'armorClass',armorclass:'armorClass',hp:'hp',maxhp:'hp',manamax:'manaMax',maxmana:'manaMax',pp:'planeswalkerPoints',planeswalkerpoints:'planeswalkerPoints',initiative:'initiative',spellcastingabilitymodifier:'castingModifier',spellcastingmodifier:'castingModifier',necromancydc:'necromancyDC',necromancyattack:'necromancyAttack',darknessdc:'darknessDC',darknessattack:'darknessAttack',concentrationslots:'concentrationSlots',walkingspeed:'walkingSpeed',flightspeed:'flightSpeed'};
const signedKeys=new Set(['spellAttack','authorityOffense','proficiencyBonus','initiative','castingModifier','necromancyAttack','darknessAttack']);
for(const k of ['str','dex','con','int','wis','cha']){aliases[k]=k+'Score';aliases[k+'score']=k+'Score';aliases[k+'modifier']=k+'Modifier';aliases[k+'mod']=k+'Modifier';aliases[k+'save']=k+'Save';aliases[k+'savingthrow']=k+'Save';signedKeys.add(k+'Modifier');signedKeys.add(k+'Save')}
function resolve(text,values){return String(text??'').replace(/(\+?)(?:\{\{\s*([A-Za-z][A-Za-z0-9_ .-]{0,63})\s*\}\}|\{\s*([A-Za-z][A-Za-z0-9_ .-]{0,63})\s*\})/g,(whole,plus,a,b)=>{let k=aliases[normalize(a||b)];let v=values?.[k];if(typeof v!=='number'||!Number.isFinite(v))return whole;return plus||signedKeys.has(k)?signed(v):String(v)})}
function values(c={},attributes=[]){const v={spellDC:c.spell_save_dc,spellAttack:c.spell_attack,authorityOffense:c.authority_offense,authorityDefense:c.authority_defense,proficiencyBonus:c.proficiency_bonus,initiative:c.initiative,armorClass:c.base_ac,hp:c.hp,manaMax:c.mana_max,planeswalkerPoints:c.planeswalker_points,necromancyDC:c.necromancy_dc,necromancyAttack:c.necromancy_attack,darknessDC:c.darkness_dc,darknessAttack:c.darkness_attack,concentrationSlots:c.concentration_slots,walkingSpeed:c.walking_speed,flightSpeed:c.flight_speed};for(const a of attributes){let k=String(a.name).toLowerCase();v[k+'Score']=a.score;v[k+'Modifier']=a.modifier;v[k+'Save']=a.save}return v}
function record(r,v){function walk(x){if(typeof x==='string')return resolve(x,v);if(Array.isArray(x))return x.map(walk);if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).map(([k,z])=>[k,walk(z)]));return x}return walk(r)}
function mastery(m){return ({prepared:'prepared',mastered:'mastered',signature:'signature','at will':'at-will',archived:'archived'})[String(m||'').toLowerCase()]||''}
function masteryAttr(m){const k=mastery(m);return k?' data-mastery="'+k+'"':''}
function legend(){return '<div class="spell-mastery-legend" aria-label="Spell border key"><span data-mastery="prepared">Prepared · reduced conventional mana</span><span data-mastery="mastered">Mastered · printed cost</span><span data-mastery="signature">Signature · listed discount</span><span>At will / archived · default border</span></div>'}
root.CampaignDisplay={resolve,values,record,masteryAttr,legend,signed};
})(typeof window!=='undefined'?window:globalThis);

// Shared archive rendering and resource primitives. Character shells remain independent.
// Structured blocks are recursive; legacy text is adapted at display time.
(function(root){
'use strict';
const api=root.CampaignDisplay;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>String(s??'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const norm=s=>slug(s).replace(/-/g,'');
const ppRule="Passive Planeswalker Point recovery (shared): an active integrated genuine spark continuously regenerates PP at 300% of its permanent maximum per 24 genuinely experienced hours (maximum/8 per hour, maximum/480 per minute, maximum/4800 per ordinary six-second round). Accumulate fractional PP, spend only whole PP for ordinary integer costs, discard overflow at the applicable recovery ceiling. Recovery continues during activity and genuine elapsed time; rests grant only their elapsed recovery, never an independent PP refill. Extra action slots and accelerated spell rounds do not add elapsed recovery. Dormant, desparked, suppressed or locked PP cannot regenerate; ordinary simulacra and artificial analogues receive no new PP recovery. Spark Fracture limits recovery to floor(normal permanent PP maximum/2), without reducing the permanent maximum or increasing the rate; lifting the ceiling does not refill the pool. Other explicit resource restrictions remain.";
function recoverPP(current,maximum,seconds,options={}){
 current=Number(current);maximum=Number(maximum);seconds=Number(seconds);
 if(!Number.isFinite(current)||!Number.isFinite(maximum)||!Number.isFinite(seconds)||maximum<=0||seconds<=0||options.active===false)return current;
 const ceiling=options.fractured?Math.floor(maximum/2):maximum;
 return current>=ceiling?current:Math.min(ceiling,current+maximum*seconds/28800);
}
function baseTier(r){const m=String(r?.tier??'').trim().match(/^(?:T\s*)?(\d+)$/i);return m?Number(m[1]):NaN}
function baseTiers(records){return [...new Set(records.map(baseTier).filter(Number.isFinite))].sort((a,b)=>a-b)}
function matchText(r,q){const terms=String(q??'').trim().toLowerCase().split(/\s+/).filter(Boolean);const body=(typeof r==='string'?r:JSON.stringify(r)).toLowerCase();return terms.every(t=>body.includes(t))}
function paragraphs(s){return String(s??'').trim().split(/\n\s*\n/).filter(Boolean).map(p=>'<p class="archive-preserve">'+esc(p)+'</p>').join('')}
function fold(name,body,options={}){
 const label=options.label?'<small class="archive-block-label">'+esc(options.label)+'</small>':'';
 const meta=options.meta?'<small class="archive-block-meta">'+esc(options.meta)+'</small>':'';
 return '<details class="archive-block'+(options.kind?' archive-block-'+esc(options.kind):'')+'"'+(options.id?' id="'+esc(options.id)+'"':'')+(options.open?' open':'')+'><summary><span class="archive-block-title">'+label+'<strong>'+esc(name)+'</strong>'+meta+'</span></summary><div class="archive-block-content">'+body+'</div></details>';
}
function parseBody(text,art=[],infer=false){
 const lines=String(text??'').split('\n'),normal=[],groups=[];
 for(let i=0;i<lines.length;i++){
  if(lines[i].trim()&&/^Expand to read individual techniques\.?$/i.test((lines[i+1]||'').trim())){
   const name=lines[i].trim(),description=lines[++i].trim(),child=[];
   while(i+1<lines.length&&(/^\s{2,}\S/.test(lines[i+1])||!lines[i+1].trim()))child.push(lines[++i].replace(/^ {2}/,''));
   groups.push({kind:'group',name,text:description,children:parseBody(child.join('\n'),art,infer)});
  }else normal.push(lines[i]);
 }
 if(groups.length){
  const flat=parseBody(normal.join('\n'),art,infer),key=b=>[b.name,b.meta||'',b.text||''].join('|');
  const children=new Set(groups.flatMap(g=>g.children.filter(b=>b.name).map(key)));
  return flat.filter(b=>!b.name||!children.has(key(b))).concat(groups);
 }

 const known=new Map(art.map(x=>[norm(x.name),x]));const blocks=[];let current={kind:'prose',name:'',lines:[]},pool=[];
 function flush(){if(current.lines.some(l=>l.trim())||current.name)blocks.push({...current,text:current.lines.join('\n').trim()});current={kind:'prose',name:'',lines:[]}}
 function flushPools(){if(pool.length){blocks.push({kind:'pools',pools:pool});pool=[]}}
 for(const raw of String(text??'').split('\n')){
  const line=raw.trim(), explicit=line.match(/^(ACTIVE|ULTIMATE|MODE|POOL|DETAIL|FACULTY|CONFIGURATION|PASSIVE):\s*(.+)$/);
  if(explicit&&explicit[1]==='POOL'){flush();const [name,max,...recharge]=explicit[2].split('|').map(x=>x.trim());pool.push({name,max,recharge:recharge.join(' | ')});continue}
  if(pool.length)flushPools();
  const pipe=line.match(/^([^|]{2,100})\s*\|\s*((?:Cost|Activation|Duration|Recharge):.+)$/i), artKey=known.get(norm(line));
  const heading=infer&&!explicit&&!pipe&&!artKey&&line.length>2&&line.length<=75&&/^[A-Z][A-Za-z0-9’' +/&()—–-]+$/.test(line)&&line.split(/\s+/).length<=8&&line.split(/\s+/).filter(w=>/^[A-Z]/.test(w)).length>=Math.max(1,line.split(/\s+/).length-2)&&!/^ID |^Tier |^T\d+ |^SECTION |^ENTRY /i.test(line);
  if(explicit||pipe||artKey||heading){
   flush();const parts=(explicit?explicit[2]:pipe?pipe[1]:line).split('|').map(x=>x.trim());const kind=explicit?({ACTIVE:'active',ULTIMATE:'ultimate',MODE:'mode',DETAIL:'detail',FACULTY:'mode',CONFIGURATION:'mode',PASSIVE:'passive'})[explicit[1]]:'mode';const name=parts.shift();current={kind,name,meta:pipe&&!explicit?pipe[2]:parts.join(' · '),artwork:known.get(norm(name))?.artwork,lines:[]};
  }else current.lines.push(raw);
 }
 flush();flushPools();const seen=new Map();return blocks.filter(b=>{if(!b.name||!['mode','active','ultimate','passive','detail'].includes(b.kind))return true;const key=norm(b.name),prev=seen.get(key);if(!prev){seen.set(key,b);return true}if(prev.kind===b.kind&&prev.text===b.text&&prev.meta===b.meta)return false;if((prev.kind==='active'||prev.kind==='ultimate')&&b.kind==='mode'){if(b.text&&b.text!==prev.text)prev.text+='\n\nAdditional mechanics\n'+b.text;if(!prev.artwork)prev.artwork=b.artwork;return false}return true});
}
function poolRows(pools){return '<div class="archive-pools">'+pools.map(p=>'<div class="archive-pool"><strong>'+esc(p.name)+'</strong><span>'+esc(p.max??p.maximum??'')+' <small>'+esc(p.recharge??'')+'</small></span></div>').join('')+'</div>'}
function technicalFields(text){
 const result=[],first=String(text??'').split(/\n\s*\n/)[0]||'';
 const re=/(?:^|[;.][ ]+)(Activation|Range|Target|Duration|Cost|Controller|Recharge|Power|Capacity|Construction time):\s*([^;\n]+?)(?=[;]|\.\s+(?:[A-Z]|$)|$)/gi;
 for(const m of first.matchAll(re)){const k=m[1][0].toUpperCase()+m[1].slice(1).toLowerCase();if(!result.some(x=>x[0]===k)&&m[2].length<350)result.push([k,m[2].trim()])}
 return result;
}
function renderText(text,options={}){
 const art=options.art||[],prefix=options.id||'record',blocks=parseBody(text,art,!!options.infer),used=new Set();
 function renderBlock(b,i,parent){
  const bid=parent+'-'+slug(b.name||b.kind)+'-'+i;
  if(b.kind==='group')return fold(b.name,paragraphs(b.text)+b.children.map((child,j)=>renderBlock(child,j,bid)).join(''),{kind:'group',id:bid});
  if(b.kind==='prose')return options.prose?options.prose(b.text):paragraphs(b.text);
  if(b.kind==='pools')return fold('Resource pools',poolRows(b.pools),{kind:'pools',open:true,id:bid});
  if(b.artwork)used.add(b.artwork);
  const im=b.artwork?'<img loading="lazy" class="archive-mode-art" src="'+esc(b.artwork)+'" alt="'+esc(b.name)+' illustration">':'';
  return fold(b.name,im+paragraphs(b.text),{kind:b.kind,label:({active:'Active ability',ultimate:'Ultimate',passive:'Passive faculty'})[b.kind],meta:b.meta,id:bid});
 }
 const html=blocks.map((b,i)=>renderBlock(b,i,prefix)).join('');
 const remainder=art.filter(a=>a.artwork&&!used.has(a.artwork));
 const specs=options.technical?technicalFields(text):[];
 const specHTML=specs.length>1?'<div class="record-meta archive-tech-specs">'+specs.map(([k,v])=>'<div><b>'+esc(k)+'.</b> '+esc(v)+'</div>').join('')+'</div>':'';
 return specHTML+html+(remainder.length?fold('Associated illustrations',remainder.map(a=>'<div class="faculty-art"><img loading="lazy" src="'+esc(a.artwork)+'" alt="'+esc(a.name)+'"><span>'+esc(a.name)+'</span></div>').join(''),{kind:'detail'}):'');
}
function renderStructured(r,options={}){
 const prefix=options.id||r.id||slug(r.name),art=options.art||(()=>''),actions=options.actions||(()=>''),poolValue=options.poolValue||(p=>p.max??p.maximum);let seq=0;
 function block(d,kind){
  if(typeof d==='string')return paragraphs(d);
  const name=d.name||d.title||'Mechanic',id=prefix+'-'+slug(name)+'-'+(++seq),nested=[...(d.children||[]),...(d.modes||[]),...(d.details||[])],desc=d.text??d.effect??d.description??'';
  const other=Object.entries(d).filter(([k,v])=>!['id','name','title','text','effect','description','children','modes','details','active_abilities','ultimates','pools','artwork','activation','duration','cost','resource','uses','recharge'].includes(k)&&v!==null&&v!=='').map(([k,v])=>k.replace(/_/g,' ')+': '+(typeof v==='object'?JSON.stringify(v):v));
  const meta=[d.activation,d.duration,d.cost!=null?'Cost: '+d.cost:null,d.uses!=null?d.uses+' / '+(d.recharge||''):d.recharge].filter(Boolean).join(' · ');
  return fold(name,art(d)+paragraphs(desc)+(other.length?paragraphs(other.join('\n')):'')+nested.map(n=>block(n,'mode')).join('')+(d.active_abilities||[]).map(n=>block(n,'active')).join('')+(d.ultimates||[]).map(n=>block(n,'ultimate')).join('')+(d.pools?.length?poolRows(d.pools):'')+actions(d,kind),{kind,label:kind==='active'?'Active ability':kind==='ultimate'?'Ultimate':'',meta,id});
 }
 return (r.pools?.length?fold('Resource pools',poolRows(r.pools.map(p=>({...p,max:poolValue(p)}))),{kind:'pools',open:true,id:prefix+'-pools'}):'')+[...(r.modes||[]),...(r.details||[])].map(d=>block(d,'mode')).join('')+(r.active_abilities||[]).map(d=>block(d,'active')).join('')+(r.ultimates||[]).map(d=>block(d,'ultimate')).join('');
}
Object.assign(api,{ppRule,recoverPP,baseTier,baseTiers,matchText,paragraphs,fold,parseBody,renderText,renderStructured,poolRows,technicalFields});
})(typeof window!=='undefined'?window:globalThis);

// Optional reader controls shared by all current and future character shells.
(function(root){
 if(!root.document)return;
 const doc=root.document;
 function start(){
  const main=doc.querySelector('main');if(!main||doc.getElementById('archive-reader-controls'))return;
  const tools=doc.createElement('details');tools.id='archive-reader-controls';tools.className='archive-reader-controls';
  tools.innerHTML='<summary>Viewing options</summary><div class="archive-reader-buttons"><button type="button" data-reader="expand">Expand modes in open records</button><button type="button" data-reader="collapse">Collapse mode bars</button><button type="button" data-reader="close">Collapse all records</button><button type="button" data-reader="compact" aria-pressed="false">Compact</button><button type="button" data-reader="large" aria-pressed="false">Large text</button><button type="button" data-reader="reading" aria-pressed="false">Reading mode</button></div>';
  main.before(tools);
  for(const mode of ['compact','large','reading']){try{if(localStorage.getItem('archive-reader-'+mode)==='true'){doc.documentElement.classList.add('archive-'+mode);tools.querySelector('[data-reader="'+mode+'"]').setAttribute('aria-pressed','true')}}catch(e){}}
  tools.addEventListener('click',event=>{
   const button=event.target.closest('button[data-reader]');if(!button)return;const mode=button.dataset.reader;
   if(mode==='expand')main.querySelectorAll('.entry[open] .archive-block,.codex[open] .archive-block').forEach(d=>d.open=true);
   else if(mode==='collapse')main.querySelectorAll('.archive-block[open]').forEach(d=>d.open=false);
   else if(mode==='close')main.querySelectorAll('details.entry[open],details.codex[open]').forEach(d=>d.open=false);
   else{const on=doc.documentElement.classList.toggle('archive-'+mode);button.setAttribute('aria-pressed',String(on));try{localStorage.setItem('archive-reader-'+mode,String(on))}catch(e){}}
  });
 }
 if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',start,{once:true});else start();
})(typeof window!=='undefined'?window:globalThis);

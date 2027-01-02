/* Optional record visualizations; no effect on records without an explicit visualization. */
(function(root){"use strict";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function solve(tau,r0,range,seconds,permanent=false){
  if(!(tau>0&&r0>0&&range>0&&seconds>0))throw new RangeError("Positive coupling, radius, range and duration required");
  if(permanent){const radius=Math.min(r0,range);return {radius,ratio:radius/r0,hold:Infinity,limit:range<r0};}
  const raw=r0*Math.cbrt(1+tau/seconds),radius=Math.min(range,raw),ratio=radius/r0;
  return {radius,ratio,hold:ratio<=1?Infinity:raw>range?tau/(ratio**3-1):seconds,limit:raw>range};
}
const opts=(values)=>values.map(x=>'<option>'+esc(x)+'</option>').join("");
const config=(name,label,values)=>'<label>'+esc(label)+'<select data-v-'+name+'>'+opts(values)+'</select></label>';
function render(v,id){
 if(v.kind!=="void-worldtube")return "";
 const p=esc(id),t=Number(v.coupling_seconds),r=Number(v.coherence_radius_ft),range=Number(v.range_ft);
 return '<details class="archive-fold void-visual" id="'+p+'-visual"><summary>Interactive worldtube · configuration &amp; duration</summary><div class="void-viz" data-void-viz data-tau="'+t+'" data-r0="'+r+'" data-range="'+range+'"><p>Set the shape and frame, then explore the stable duration. The preview represents the enclosing sphere, not the amount of matter inside it. Growth and shrink speeds do not define the permanent radius.</p><div class="void-controls">'+
 config("shape","Shape",["Solid volume","Hollow shell","Planar layer","Custom contiguous geometry"])+
 config("geometry","Geometry",["Invariant T13 geometry","Local-metric geometry"])+
 config("anchor","Reference frame",["Local surface / structure","Body center","Stellar frame","Free-fall geodesic","Custom worldline","Asymptotic infinity","External multiversal frame"])+
 config("orientation","Orientation",["Co-rotate with anchor","Fermi–Walker transport","Prescribed rotation","Asymptotic orientation"])+
 config("fallback","Anchor loss",["Release into free fall","Continue prescribed worldline","Predeclared fallback frame"])+
 '<label class="void-check"><input type="checkbox" data-v-permanent> Permanent equilibrium</label><label class="void-wide">Stable duration <input type="range" min="-15" max="0" step="0.05" value="-9" data-v-time aria-label="Logarithmic stable duration in seconds"><output data-v-duration>1 ns</output><small>1 femtosecond — 1 second; permanent is a separate choice.</small></label></div><svg viewBox="0 0 480 250" role="img" aria-label="Enclosing sphere during excision, reflection and restoration"><defs><linearGradient id="'+p+'-mirror" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f1f6ff"/><stop offset=".48" stop-color="#44516a"/><stop offset=".52" stop-color="#e1eaf8"/><stop offset="1" stop-color="#58657d"/></linearGradient><pattern id="'+p+'-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#aaa0d4" stroke-opacity=".15" fill="none"/></pattern></defs><rect width="480" height="250" rx="10" fill="#171b28"/><rect x="8" y="8" width="464" height="234" rx="8" fill="url(#'+p+'-grid)"/><circle cx="240" cy="116" r="35" fill="none" stroke="#d0b7fa" stroke-dasharray="4 5"/><circle data-v-outline cx="240" cy="116" r="67" fill="none" stroke="#b79ade" stroke-dasharray="5 5"/><circle data-v-sphere cx="240" cy="116" r="67" fill="url(#'+p+'-mirror)" stroke="#f0e9ff" stroke-width="2"/><path d="M275 116L342 58H459" fill="none" stroke="#c9b4ef"/><text x="459" y="49" fill="#c9b4ef" font-size="12" text-anchor="end">300 ft reference</text><text x="240" y="217" data-v-phase fill="#ece6ff" font-size="16" text-anchor="middle">Stable · reflection</text><text x="240" y="237" fill="#aebbd2" font-size="11" text-anchor="middle">Logarithmic size · animation slowed, not physical time</text></svg><div class="void-results"><div><small>Envelope radius</small><strong data-v-radius></strong></div><div><small>Envelope volume multiplier</small><strong data-v-volume></strong></div><div><small>Maximum stable hold</small><strong data-v-hold></strong></div></div><p data-v-note class="muted"></p><div class="void-controls"><label>Illustrative growth timing<input type="range" min="1" max="5" value="3" step="1" data-v-grow aria-label="Illustrative growth speed"></label><label>Illustrative shrink timing<input type="range" min="1" max="5" value="3" step="1" data-v-shrink aria-label="Illustrative shrink speed"></label><button type="button" data-v-play>Play phases</button></div><p class="void-summary" data-v-summary></p></div></details>';
}
const ft=x=>x>=5280?(x/5280).toFixed(4)+" mi":x.toFixed(x<301?6:2)+" ft";
const time=x=>!isFinite(x)?"Permanent":x>=1?x.toPrecision(4)+" s":x>=1e-3?(x*1e3).toPrecision(4)+" ms":x>=1e-6?(x*1e6).toPrecision(4)+" μs":x>=1e-9?(x*1e9).toPrecision(4)+" ns":x>=1e-12?(x*1e12).toPrecision(4)+" ps":(x*1e15).toPrecision(4)+" fs";
const query=(b,k)=>b.querySelector("[data-v-"+k+"]");
const mirror=b=>"url(#"+b.closest("details").id.replace(/-visual$/,"")+"-mirror)";
function update(b){
 const q=k=>query(b,k),permanent=q("permanent").checked,t=10**Number(q("time").value);
 const s=solve(+b.dataset.tau,+b.dataset.r0,+b.dataset.range,t,permanent),r=Math.min(96,Math.max(4,35+Math.log10(s.ratio)*29));
 q("time").disabled=permanent;q("shrink").disabled=permanent;
 q("duration").textContent=permanent?"∞":time(t);q("radius").textContent=ft(s.radius);
 q("volume").textContent=(s.ratio**3).toLocaleString(undefined,{maximumFractionDigits:3})+"×";q("hold").textContent=time(s.hold);
 q("note").textContent=s.limit?"The 10-mile targeting range caps this centered envelope. Off-center shapes have less available range.":"The stable capacity measures the enclosing sphere, not the volume of erased material.";
 q("sphere").setAttribute("r",r);q("sphere").setAttribute("fill",mirror(b));q("outline").setAttribute("r",r);
 q("phase").textContent=permanent?"Permanent · reflection":"Stable · reflection";
 q("summary").textContent=[q("shape").value,q("geometry").value,q("anchor").value,q("orientation").value,q("fallback").value].join(" · ");
 return {r,permanent};
}
const runs=new WeakMap();
function stop(b,reset=false){
 const run=runs.get(b);if(run){cancelAnimationFrame(run.frame);runs.delete(b);}
 query(b,"play").textContent="Play phases";if(reset&&b.isConnected)update(b);
}
function play(b){
 if(runs.has(b)){stop(b,true);return;}
 const s=update(b),q=k=>query(b,k),sphere=q("sphere"),phase=q("phase"),start=performance.now();
 const grow=6000/Number(q("grow").value),hold=1600,shrink=s.permanent?0:6000/Number(q("shrink").value),total=grow+hold+shrink;
 const run={frame:0};runs.set(b,run);q("play").textContent="Stop animation";
 function frame(now){
   if(!b.isConnected||!b.closest("details").open){stop(b);return;}
   if(!runs.has(b))return;
   const elapsed=now-start;
   if(elapsed>=total){stop(b);sphere.setAttribute("r",s.permanent?s.r:0);sphere.setAttribute("fill",mirror(b));phase.textContent=s.permanent?"Permanent · reflection":"Complete · space restored";return;}
   const growing=elapsed<grow,shrinking=!s.permanent&&elapsed>grow+hold,frac=growing?elapsed/grow:shrinking?1-(elapsed-grow-hold)/shrink:1;
   sphere.setAttribute("r",Math.max(0,s.r*frac));sphere.setAttribute("fill",growing?"#090b14":mirror(b));
   phase.textContent=growing?"Expansion · excision":shrinking?"Contraction · reflection / restoration":s.permanent?"Permanent · reflection":"Stable · reflection";
   run.frame=requestAnimationFrame(frame);
 }
 run.frame=requestAnimationFrame(frame);
}
if(typeof document!=="undefined"){
 document.addEventListener("input",e=>{const b=e.target.closest?.("[data-void-viz]");if(b)stop(b,true);});
 document.addEventListener("change",e=>{const b=e.target.closest?.("[data-void-viz]");if(b)stop(b,true);});
 document.addEventListener("click",e=>{if(e.target.matches?.("[data-v-play]"))play(e.target.closest("[data-void-viz]"));});
 document.addEventListener("toggle",e=>{if(e.target.classList?.contains("void-visual")){const b=e.target.querySelector("[data-void-viz]");if(b){if(e.target.open)update(b);else stop(b);}}},true);
 const observer=new MutationObserver(()=>document.querySelectorAll("[data-void-viz]").forEach(b=>{if(!b.dataset.initialized){b.dataset.initialized="1";update(b);}}));
 observer.observe(document.documentElement,{childList:true,subtree:true});
}
root.WorldtubeVisual={render,solve};if(typeof module!=="undefined")module.exports=root.WorldtubeVisual;
})(typeof window!=="undefined"?window:globalThis);

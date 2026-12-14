const tones={
 clay:{label:"Baked clay",base:"#c27557",light:"#efab86",dark:"#753e30"},
 flax:{label:"Raw flax",base:"#c6a776",light:"#ebd4a7",dark:"#796244"},
 olive:{label:"Dried olive",base:"#89936a",light:"#c0c895",dark:"#535a40"},
 ink:{label:"Black tea",base:"#73635c",light:"#bca297",dark:"#4b3a34"},
 chalk:{label:"Chalk thread",base:"#e4d8bb",light:"#f5e7c9",dark:"#938568"}
};
const palette=Object.keys(tones),max=6;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
class TerracottaThreads extends HTMLElement{
 #threads=[{id:1,color:"clay"},{id:2,color:"flax"},{id:3,color:"olive"}];#next=4;
 #list;#form;#status;#field;#add;#stage;#texture;#cloth;#shuttle;#event;
 #drag=null;#raf=0;#media=matchMedia("(prefers-reduced-motion: reduce)");
 #motion=()=>{cancelAnimationFrame(this.#raf);this.#paint(this.#threads);this.#shuttle.setAttribute("transform","translate(0 0)")};
 #esc=e=>{if(e.key==="Escape"&&this.#drag){e.preventDefault();this.#abort(true)}};
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>
  :host{display:block;font:500 .96rem/1.5 system-ui,sans-serif;color:#fbecd9}.bench{background:linear-gradient(145deg,#774e3c,#523d31 67%);border:1px solid #a8846d;border-radius:16px;overflow:hidden}svg{display:block;width:100%;height:auto;background:#664735}.panel{padding:1rem 1.14rem 1.2rem}h2{font:600 1.46rem/1.17 Georgia,serif;margin:0}p{color:#efe0c8;margin:.35rem 0 .85rem}form{display:flex;align-items:end;flex-wrap:wrap;gap:.45rem}label{display:block;font-size:.88rem;color:#efdbbd}select{display:block;min-height:44px;font:inherit;color:#f9ead2;background:#483729;border:1px solid #b68e70;border-radius:7px;padding:.4rem .5rem}button{min-height:44px;padding:.35rem .62rem;border:1px solid #b78f73;border-radius:6px;background:#523a2d;color:#f9e8cf;font:inherit;cursor:pointer}button:disabled{opacity:.52;cursor:default}:is(select,button):focus-visible{outline:3px solid #ffd39d;outline-offset:3px}ol{margin:.6rem 0 0;padding-left:1.35rem}.row{display:flex;flex-wrap:wrap;gap:.36rem;align-items:center}.entry{margin:.38rem 0;padding:.36rem .4rem;background:#694935;border:1px solid #9e765c;border-radius:6px}.entry[aria-current=true]{outline:2px solid #ffd39b}.chip{display:inline-block;width:.85rem;height:.85rem;border:1px solid #cdb38d;border-radius:2px;background:var(--thread)}.name{min-inline-size:7ch;flex:1}.grip{touch-action:none;user-select:none;cursor:grab;min-inline-size:46px;text-align:center}.grip:active{cursor:grabbing}.status{color:#f3cfa1;min-height:1.45em;font-size:.85rem;margin:.35rem 0}.instructions{font-size:.84rem;color:#f2d7b9}.ghost-land{opacity:.2}
  </style><article class="bench"><svg viewBox="0 0 720 344" aria-hidden="true">
  <defs><linearGradient id="claybed" x2="0" y2="1"><stop stop-color="#a06f51"/><stop offset="1" stop-color="#5e442f"/></linearGradient><linearGradient id="rim"><stop stop-color="#70513b"/><stop offset=".35" stop-color="#c68e62"/><stop offset=".55" stop-color="#b78656"/><stop offset="1" stop-color="#8c654a"/></linearGradient><pattern id="dust" width="16" height="13" patternUnits="userSpaceOnUse"><path d="M1 2l4 1m6 5h3m-10 2h4" stroke="#f0c095" stroke-width=".7" opacity=".27"/><circle cx="10" cy="2" r="1.1" fill="#5c3e30" opacity=".56"/></pattern><pattern id="fiber" width="9" height="8" patternUnits="userSpaceOnUse"><path d="M0 1h9m-9 3h9m-9 2h9" stroke="#f5d3a4" opacity=".28" stroke-width=".65"/><path d="M2 0v8m4-8v8" stroke="#493124" opacity=".52" stroke-width=".65"/></pattern></defs>
  <rect x="6" y="6" width="708" height="332" rx="17" fill="url(#claybed)" stroke="#b88c6f" stroke-width="2"/>
  <rect x="19" y="19" width="682" height="306" rx="10" fill="url(#dust)" stroke="#a77e59"/>
  <path d="M31 77V32h50m557 0h50v45m0 185v50h-50m-557 0H31v-50" fill="none" stroke="#e0b78d" stroke-width="2"/>
  <text x="54" y="56" font-family="monospace" font-size="12" letter-spacing="2.4" fill="#f1d2a8">TERRACOTTA / THREAD ORDER</text>
  <rect x="122" y="87" width="477" height="174" rx="15" fill="#5d422f" stroke="url(#rim)" stroke-width="12"/><rect x="141" y="103" width="438" height="142" rx="7" fill="#493829" stroke="#c49a70"/>
  <g class="cloth"></g><rect x="145" y="108" width="430" height="131" rx="4" fill="url(#fiber)" opacity=".7" pointer-events="none"/>
  <path d="M141 112h438m-438 121h438" stroke="#f3cf93" stroke-opacity=".65" stroke-width="2" stroke-dasharray="4 4"/>
  <g class="shuttle"><path d="M309 270q51-18 103 0l-19 18h-65z" fill="url(#rim)" stroke="#d5a77c" stroke-width="2"/><path d="M337 275h47" stroke="#533b2b" stroke-width="4" stroke-linecap="round"/><path d="M323 271l14 10m61-10-12 10" stroke="#e0b88b" opacity=".61"/></g>
  <text class="thread-count" x="55" y="295" font-family="monospace" font-size="12" fill="#eaceab" letter-spacing="2"></text>
  </svg><div class="panel"><h2>Thread order</h2><p>Add fibers to the band; move a thread to change the woven order.</p><form><label>Fiber color <select>${palette.map(k=>`<option value="${k}">${tones[k].label}</option>`).join("")}</select></label><button type="submit">Add thread</button></form><p class="instructions">Up to six threads. Move Up or Down with the row buttons, or drag a row handle. Escape cancels a drag.</p><p class="status" role="status"></p><ol aria-label="Thread order"></ol></div></article>`;
  const q=s=>this.shadowRoot.querySelector(s);
  this.#list=q("ol");this.#form=q("form");this.#field=q("select");this.#add=q("button[type=submit]");this.#status=q(".status");this.#stage=q("svg");this.#cloth=q(".cloth");this.#shuttle=q(".shuttle");
  this.#form.addEventListener("submit",e=>{e.preventDefault();this.#append()});
 }
 connectedCallback(){this.#media.addEventListener("change",this.#motion);this.ownerDocument.addEventListener("keydown",this.#esc);this.#render();this.#motion()}
 disconnectedCallback(){this.#media.removeEventListener("change",this.#motion);this.ownerDocument.removeEventListener("keydown",this.#esc);this.#abort(false);cancelAnimationFrame(this.#raf)}
 get value(){return this.#threads.map(({id,color})=>({id,color}))}
 set value(colors){
  if(!Array.isArray(colors))return;
  this.#abort(false);
  this.#threads=colors.filter(c=>typeof c==="string"&&palette.includes(c)).slice(0,max).map(color=>({id:this.#id(),color}));
  this.#render();this.#motion();
 }
 #id(){if(this.#next>=Number.MAX_SAFE_INTEGER)this.#next=1;while(this.#threads.some(t=>t.id===this.#next))this.#next++;return this.#next++}
 #append(){if(this.#threads.length===max)return;const item={id:this.#id(),color:this.#field.value};this.#threads.push(item);this.#changed("add",tones[item.color].label+" added.")}
 #remove(id){const i=this.#threads.findIndex(x=>x.id===id);if(i<0)return;const [item]=this.#threads.splice(i,1);const neighbor=this.#threads[Math.min(i,this.#threads.length-1)]?.id;this.#changed("remove",tones[item.color].label+" removed.",neighbor,"remove")}
 #reorder(id,to,focus){
  const from=this.#threads.findIndex(x=>x.id===id);
  if(from<0||to<0||to>=this.#threads.length||to===from)return;
  const [item]=this.#threads.splice(from,1);this.#threads.splice(to,0,item);
  this.#changed("reorder",tones[item.color].label+" moved to position "+(to+1)+".",id,focus);
 }
 #changed(type,notice,id,focus){
  this.#render();this.#pulse();this.#status.textContent=notice;
  if(focus)(this.#list.querySelector('[data-id="'+id+'"] .'+focus+':not(:disabled)')||this.#list.querySelector('[data-id="'+id+'"] button:not(:disabled)')||this.#field).focus();
  this.dispatchEvent(new CustomEvent("terracotta-order-change",{bubbles:true,composed:true,detail:{operation:type,threads:this.value}}))
 }
 #render(){
  this.#add.disabled=this.#threads.length>=max;
  this.#list.replaceChildren(...this.#threads.map((item,i)=>{
   const step=i+1,n=tones[item.color].label;
   const make=(tag,attrs={})=>Object.assign(this.ownerDocument.createElement(tag),attrs);
   const li=make("li",{className:"entry"});li.dataset.id=item.id;const row=make("div",{className:"row"});
   const grip=make("span",{className:"grip",textContent:"⋮⋮"});grip.setAttribute("aria-hidden","true");grip.title="Drag to reorder";
   grip.onpointerdown=e=>this.#start(e,grip,item.id);
   grip.onpointermove=e=>this.#pull(e);
   grip.onpointerup=e=>this.#drop(e);
   grip.onpointercancel=e=>{if(this.#drag?.pointer===e.pointerId)this.#abort(true)};
   grip.onlostpointercapture=e=>{if(this.#drag?.pointer===e.pointerId)this.#abort(true)};
   const chip=make("span",{className:"chip"});chip.style.setProperty("--thread",tones[item.color].base);chip.setAttribute("aria-hidden","true");
   const name=make("span",{className:"name",textContent:n});
   row.append(grip,chip,name);
   for(const [label,disabled,handler] of [["Up",i===0,()=>this.#reorder(item.id,i-1,"up")],["Down",step===this.#threads.length,()=>this.#reorder(item.id,i+1,"down")],["Remove",false,()=>this.#remove(item.id)]]){
    const b=make("button",{type:"button",className:label.toLowerCase(),textContent:label,disabled});b.setAttribute("aria-label",label+" thread "+step+": "+n);b.onclick=handler;row.append(b)
   }
   li.append(row);return li
  }));
 }
 #start(e,grip,id){if(!e.isPrimary||e.button!==0||this.#drag)return;e.preventDefault();cancelAnimationFrame(this.#raf);this.#drag={pointer:e.pointerId,grip,id,to:this.#threads.findIndex(t=>t.id===id)};grip.setPointerCapture(e.pointerId)}
 #pull(e){
  const g=this.#drag;if(g?.pointer!==e.pointerId)return;
  const centers=[...this.#list.children].map(el=>{const r=el.getBoundingClientRect();return r.y+r.height/2});
  let nearest=0;for(let i=1;i<centers.length;i++)if(Math.abs(centers[i]-e.clientY)<Math.abs(centers[nearest]-e.clientY))nearest=i;
  g.to=nearest;[...this.#list.children].forEach((el,i)=>el.toggleAttribute("aria-current",i===nearest));
  this.#list.children[nearest].setAttribute("aria-current","true");
  if(this.#media.matches)return;
  const preview=[...this.#threads];const [moving]=preview.splice(preview.findIndex(t=>t.id===g.id),1);preview.splice(nearest,0,moving);
  this.#paint(preview);this.#shuttle.setAttribute("transform","translate("+((nearest-(preview.length-1)/2)*28)+" -10)")
 }
 #drop(e){const g=this.#drag;if(g?.pointer!==e.pointerId)return;this.#abort(false);this.#reorder(g.id,g.to,null)}
 #abort(announce){
  const g=this.#drag;if(!g)return;this.#drag=null;
  if(g.grip.hasPointerCapture(g.pointer))g.grip.releasePointerCapture(g.pointer);
  for(const item of this.#list.children)item.removeAttribute("aria-current");
  if(announce)this.#status.textContent="Reorder cancelled.";
  this.#motion()
 }
 #paint(list){
  const width=430/Math.max(1,list.length),ns="http://www.w3.org/2000/svg";
  this.#cloth.replaceChildren(...list.flatMap((item,i)=>{
   const t=tones[item.color],baseX=145+width*i;
   return [[baseX,108,width,131,t.base],[baseX,110,width,6,t.light],[baseX,230,width,9,t.dark],[baseX+width-3,109,3,129,t.dark]].map(([x,y,w,h,fill])=>{
    const r=this.ownerDocument.createElementNS(ns,"rect");
    for(const [k,v] of Object.entries({x,y,width:w,height:h,fill}))r.setAttribute(k,v);return r
   })
  }));
  this.#stage.querySelector(".thread-count").textContent=String(list.length).padStart(2,"0")+" / 06 FIBERS";
 }
 #pulse(){
  cancelAnimationFrame(this.#raf);this.#paint(this.#threads);
  if(this.#media.matches){this.#shuttle.setAttribute("transform","translate(0 0)");return}
  const since=performance.now();
  const frame=now=>{const t=clamp((now-since)/590,0,1);
   if(t===1){this.#shuttle.setAttribute("transform","translate(0 0)");return}
   this.#shuttle.setAttribute("transform","translate("+(Math.sin(t*Math.PI*2)*64*(1-t))+" "+(-Math.sin(Math.PI*t)*14)+")");
   this.#raf=requestAnimationFrame(frame)
  };
  this.#raf=requestAnimationFrame(frame)
 }
}
if(!customElements.get("terracotta-threads"))customElements.define("terracotta-threads",TerracottaThreads);
export {TerracottaThreads};

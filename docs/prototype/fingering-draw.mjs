// Prototype: fingering diagrams under the notes of an OSMD score.
// 1) addFingeringSlots() writes the note name as lyric line 1 and, on lines 2…N, a blank slot of the diagram's size
// 2) after osmd.render(), drawFingerings() replaces the marker text of line 2 with an SVG diagram
const NS="http://www.w3.org/2000/svg";
const STEP={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const kid=(e,n)=>Array.from(e.children).find(c=>c.localName===n);
const txt=(e,n)=>{const c=kid(e,n);return c?c.textContent.trim():"";};
export const SLOT_LINES={recorder:4,sax:4};
// "Q000" … same width for every note, so the slots are evenly wide
const marker=(i)=>"Q"+String(i).padStart(3,"0");
export function addFingeringSlots(xml,noteName,kind){
  const doc=new DOMParser().parseFromString(xml,"application/xml"),slots=[];
  doc.querySelectorAll("lyric").forEach(l=>l.remove());
  doc.querySelectorAll("note").forEach(n=>{
    const p=kid(n,"pitch");if(!p||kid(n,"chord"))return;
    const ties=Array.from(n.children).filter(c=>c.localName==="tie").map(t=>t.getAttribute("type"));
    if(ties.includes("stop")&&!ties.includes("start"))return;
    const midi=(+txt(p,"octave")+1)*12+STEP[txt(p,"step")]+Math.round(+txt(p,"alter")||0);
    const id=slots.length;slots.push(midi);
    const lines=[noteName(txt(p,"step"),txt(p,"alter")),marker(id)];
    for(let i=2;i<=SLOT_LINES[kind];i++)lines.push("\u2007");
    const before=kid(n,"play")||kid(n,"listen")||null;
    lines.forEach((s,i)=>{const l=doc.createElement("lyric");l.setAttribute("number",i+1);l.setAttribute("placement","below");
      l.innerHTML=`<syllabic>single</syllabic><text>${s}</text>`;n.insertBefore(l,before);});
  });
  const out=new XMLSerializer().serializeToString(doc);
  return {xml:/^\s*<\?xml/.test(out)?out:'<?xml version="1.0" encoding="UTF-8"?>\n'+out,slots};
}
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e;};
function dot(g,x,y,r,s,c){
  el("circle",{cx:x,cy:y,r,fill:s==="closed"?c:"#fff",stroke:c,"stroke-width":1.3},g);
  if(s==="pinch"||s==="half")el("path",{d:`M${x} ${y-r}A${r} ${r} 0 0 0 ${x} ${y+r}Z`,fill:c},g);
}
export function diagram(kind,f,c="#111"){            // viewBox 32 × 100
  const g=document.createElementNS(NS,"g");
  if(!f){const t=el("text",{x:16,y:30,"font-size":22,"text-anchor":"middle",fill:"#b42318","font-weight":700},g);t.textContent="!";return g;}
  if(kind==="recorder"){
    el("rect",{x:11,y:1,width:18,height:98,rx:9,fill:"#fff",stroke:"#aeb4bd","stroke-width":.8},g);
    dot(g,4.5,10,3.8,f.holes[0],c);
    [10,22,34,51,63].forEach((y,i)=>dot(g,20,y,4.4,f.holes[i+1],c));
    [[6,76],[7,88]].forEach(([h,y])=>{const s=f.holes[h];dot(g,16.6,y,3.1,s?"closed":0,c);dot(g,24,y,2.2,s==="closed"?s:0,c);});
  }else{
    const k=new Set(f.keys);
    el("rect",{x:2,y:3,width:5,height:12,rx:2.5,fill:k.has("octave")?c:"#fff",stroke:c,"stroke-width":1.2},g);
    ["L1","L2","L3"].forEach((n,i)=>dot(g,18,9+i*13,5,k.has(n)&&"closed",c));
    el("line",{x1:11,x2:25,y1:44,y2:44,stroke:c,"stroke-width":1.2},g);
    ["R1","R2","R3"].forEach((n,i)=>dot(g,18,53+i*13,5,k.has(n)&&"closed",c));
    const LAB={lowBb:"B♭",lowB:"B",lowCs:"C♯",lowC:"C",Eb:"E♭",Gs:"G♯",sideBb:"B♭",sideC:"C",sideFs:"F♯",bis:"bis",palmD:"D",palmEb:"E♭",palmF:"F",highE:"E",highFs:"F♯",frontF:"F"};
    const ex=f.keys.filter(n=>LAB[n]);
    if(ex.length){const t=el("text",{x:16,y:97,"font-size":ex.length>2?7.5:10,"text-anchor":"middle",fill:c,"font-weight":700,"font-family":"sans-serif"},g);t.textContent=ex.map(n=>LAB[n]).join(" ");}
  }
  return g;
}
export function drawFingerings(box,slots,chart){
  let n=0;
  for(const t of Array.from(box.querySelectorAll("text"))){
    const m=/^Q(\d{3})$/.exec(t.textContent.trim());if(!m)continue;
    const b=t.getBBox(),f=chart.notes[slots[+m[1]]],line=parseFloat(t.getAttribute("font-size"))||b.height;
    const h=b.height*3.9,s=h/100,g=diagram(chart.kind,f);
    g.setAttribute("transform",`translate(${b.x+b.width/2-(chart.kind==="recorder"?20:18)*s} ${b.y}) scale(${s})`);
    g.setAttribute("class","fingering");g.setAttribute("data-midi",slots[+m[1]]);
    t.replaceWith(g);n++;
  }
  return n;
}

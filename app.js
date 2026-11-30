(function(){
"use strict";
var H = window.AT_HOURS || [], TEL = window.AT_TEL || "";
var $ = function(s,c){return (c||document).querySelector(s)}, $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var V = (document.querySelector('link[href^="styles.css"]')||{}).getAttribute ? (document.querySelector('link[href^="styles.css"]').getAttribute("href").split("v=")[1]||"1") : "1";

/* ---------- menú móvil */
var bur = $(".burger"), mm = $("#mm");
if (bur) bur.addEventListener("click", function(){
  var on = bur.getAttribute("aria-expanded") !== "true";
  bur.setAttribute("aria-expanded", on); mm.classList.toggle("on", on); mm.setAttribute("aria-hidden", !on);
  document.body.style.overflow = on ? "hidden" : "";
});

/* ---------- horario */
function dia(d){return (d.getDay()+6)%7}
function min(t){var p=t.split(":");return +p[0]*60+ +p[1]}
function estado(){
  var n=new Date(), d=dia(n), m=n.getHours()*60+n.getMinutes(), tr=H[d]||[];
  for (var i=0;i<tr.length;i++){ if(m>=min(tr[i][0]) && m<min(tr[i][1])) return {ab:true, txt:"Abierto ahora · hasta las "+tr[i][1]}; }
  for (var k=0;k<8;k++){
    var dd=(d+k)%7, t=H[dd]||[];
    for (var j=0;j<t.length;j++){ if(k>0 || min(t[j][0])>m){
      var nom = k===0 ? "hoy" : k===1 ? "mañana" : ["el lunes","el martes","el miércoles","el jueves","el viernes","el sábado","el domingo"][dd];
      return {ab:false, txt:"Cerrado · abre "+nom+" a las "+t[j][0]}; } }
  }
  return {ab:false, txt:"Cerrado"};
}
$$("[data-estado]").forEach(function(el){var e=estado(); el.classList.toggle("ab",e.ab); el.querySelector("span").textContent=e.txt;});
$$(".hor li").forEach(function(li){ if(+li.dataset.d===dia(new Date())) li.classList.add("hoy"); });

/* ---------- el dibujo de las flores: acuarela botánica */
function rnd(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hx(h){h=h.replace("#","");return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)];}
function mix(a,b,t){var x=hx(a),y=hx(b);return "#"+[0,1,2].map(function(i){var v=Math.round(x[i]+(y[i]-x[i])*t);return(v<16?"0":"")+v.toString(16);}).join("");}
function f2(n){return Math.round(n*10)/10}
var PAL = {
  blanco:["#FFFFFF","#F7F4EC","#EEF1E6","#F4EFE6"],
  rosa:["#F4C7C5","#E8A0A8","#F8DCD5","#DB8193","#FBEAE4"],
  malva:["#C3A8D6","#9C7BB8","#DCCDEA","#7E5C9B","#EEE6F5"],
  calido:["#F3AE66","#F6CB5E","#EA7F55","#F8DDA6","#F2B98E"],
  sorpresa:["#F4C7C5","#F6CB5E","#C3A8D6","#FFFFFF","#EA7F55","#DB8193"]
};
var HOJAS=["#5E7356","#738A68","#8BA383","#4E6548"];
var DEF={};var uid=0;
function grad(c){var k="g"+c.slice(1);if(!DEF[k])DEF[k]='<radialGradient id="'+k+'" cx="50%" cy="55%" r="65%"><stop offset="0" stop-color="'+mix(c,"#ffffff",.6)+'"/><stop offset=".55" stop-color="'+c+'"/><stop offset="1" stop-color="'+mix(c,"#3b2a2a",.22)+'"/></radialGradient>';return "url(#"+k+")";}
function lgrad(c){var k="l"+c.slice(1);if(!DEF[k])DEF[k]='<linearGradient id="'+k+'" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="'+mix(c,"#1a2a1a",.25)+'"/><stop offset="1" stop-color="'+mix(c,"#ffffff",.25)+'"/></linearGradient>';return "url(#"+k+")";}
function petalo(l,w,ang,c,op){var sc=mix(c,"#3b2a2a",.38);
  return '<path transform="rotate('+f2(ang)+')" d="M0 0 C'+f2(w)+' '+f2(-l*.32)+' '+f2(w*.92)+' '+f2(-l*.86)+' 0 '+f2(-l)+' C'+f2(-w*.92)+' '+f2(-l*.86)+' '+f2(-w)+' '+f2(-l*.32)+' 0 0Z" fill="'+grad(c)+'" stroke="'+sc+'" stroke-opacity="'+(op||.4)+'" stroke-width=".7"/>';}
function rosaF(r,c,R){var s="",k,o=R()*72;
  for(k=0;k<5;k++)s+=petalo(r,r*.66,o+k*72,c);
  for(k=0;k<5;k++)s+=petalo(r*.76,r*.56,o+36+k*72,mix(c,"#ffffff",.08));
  for(k=0;k<4;k++)s+=petalo(r*.5,r*.42,o+18+k*90,mix(c,"#3b2a2a",.04));
  var d=mix(c,"#3b2a2a",.45);
  return s+'<path d="M'+f2(-r*.28)+' '+f2(r*.05)+'a'+f2(r*.3)+' '+f2(r*.26)+' 0 1 1 '+f2(r*.5)+' '+f2(r*.12)+'a'+f2(r*.18)+' '+f2(r*.16)+' 0 1 1 '+f2(-r*.26)+' '+f2(-r*.2)+'" fill="none" stroke="'+d+'" stroke-opacity=".55" stroke-width="1" stroke-linecap="round"/><ellipse rx="'+f2(r*.12)+'" ry="'+f2(r*.08)+'" fill="'+mix(c,"#3b2a2a",.25)+'"/>';}
function peoniaF(r,c,R){var s="",k,o=R()*60;
  for(k=0;k<8;k++)s+=petalo(r*(.95+R()*.1),r*.7,o+k*45,c,.3);
  for(k=0;k<7;k++)s+=petalo(r*.74,r*.6,o+20+k*51,mix(c,"#ffffff",.12),.3);
  for(k=0;k<6;k++)s+=petalo(r*.5,r*.46,o+10+k*60,mix(c,"#ffffff",.2),.3);
  for(k=0;k<5;k++)s+=petalo(r*.3,r*.3,o+k*72,mix(c,"#3b2a2a",.06),.35);
  return s;}
function ranF(r,c){var s="",k;for(k=0;k<6;k++){var rr=r*(1-k*.15),cc=k%2?mix(c,"#ffffff",.25):c;
  s+='<circle r="'+f2(rr)+'" cy="'+f2(k*r*.03)+'" fill="'+grad(cc)+'" stroke="'+mix(c,"#3b2a2a",.35)+'" stroke-opacity=".35" stroke-width=".7"/>';}
  return s+'<circle r="'+f2(r*.11)+'" fill="#5D6B3A"/>';}
function anemonaF(r,c,R){var s="",k,o=R()*60;for(k=0;k<6;k++)s+=petalo(r,r*.78,o+k*60,c,.3);
  s+='<circle r="'+f2(r*.3)+'" fill="#2A2638"/>';for(k=0;k<14;k++){var a=k/14*6.283;s+='<circle cx="'+f2(Math.cos(a)*r*.38)+'" cy="'+f2(Math.sin(a)*r*.38)+'" r="'+f2(r*.05)+'" fill="#3A3448"/>';}
  return s+'<circle r="'+f2(r*.14)+'" fill="#4A4560"/>';}
function margF(r,c,R){var s="",n=15,k;for(k=0;k<n;k++)s+=petalo(r,r*.2,k*360/n+R()*6,c,.3);
  return s+'<circle r="'+f2(r*.3)+'" fill="'+grad("#E5B53A")+'"/><circle r="'+f2(r*.3)+'" fill="none" stroke="#9A7420" stroke-dasharray="1 1.6" stroke-width="1.2" stroke-opacity=".6"/>';}
function girasolF(r,c,R){var s="",n=18,k;for(k=0;k<n;k++)s+=petalo(r,r*.24,k*360/n,k%2?"#F6C443":"#F2B42E",.35);
  s+='<circle r="'+f2(r*.42)+'" fill="'+grad("#6B4423")+'"/>';for(k=0;k<20;k++){var a=k*2.4,d=Math.sqrt(k/20)*r*.36;s+='<circle cx="'+f2(Math.cos(a)*d)+'" cy="'+f2(Math.sin(a)*d)+'" r="1.1" fill="#3E2614"/>';}return s;}
function tulipanF(r,c,R){var d=mix(c,"#3b2a2a",.38);
  return '<g transform="rotate('+f2(-R()*30+15)+')"><path d="M0 '+f2(r*.7)+' C'+f2(-r*.9)+' '+f2(r*.5)+' '+f2(-r*.8)+' '+f2(-r*.5)+' '+f2(-r*.42)+' '+f2(-r*.95)+' L0 '+f2(-r*.5)+' L'+f2(r*.42)+' '+f2(-r*.95)+' C'+f2(r*.8)+' '+f2(-r*.5)+' '+f2(r*.9)+' '+f2(r*.5)+' 0 '+f2(r*.7)+'Z" fill="'+grad(c)+'" stroke="'+d+'" stroke-opacity=".45" stroke-width=".8"/><path d="M0 '+f2(r*.68)+' C'+f2(-r*.4)+' '+f2(r*.2)+' '+f2(-r*.2)+' '+f2(-r*.6)+' 0 '+f2(-r*1.02)+' C'+f2(r*.2)+' '+f2(-r*.6)+' '+f2(r*.4)+' '+f2(r*.2)+' 0 '+f2(r*.68)+'Z" fill="'+mix(c,"#ffffff",.2)+'" stroke="'+d+'" stroke-opacity=".35" stroke-width=".7"/></g>';}
function paniculataF(r,R){var s="",k;for(k=0;k<16;k++){var a=R()*6.283,d=Math.sqrt(R())*r;var x=Math.cos(a)*d,y=Math.sin(a)*d;
  s+='<path d="M0 0 L'+f2(x)+' '+f2(y)+'" stroke="#9BAA86" stroke-width=".5" opacity=".6"/><circle cx="'+f2(x)+'" cy="'+f2(y)+'" r="'+f2(1.6+R()*1.4)+'" fill="#FFFFFF" stroke="#D9D6CC" stroke-width=".4"/>';}return s;}
function eucaF(len,R){var s='<path d="M0 0 Q '+f2(len*.12)+' '+f2(-len*.5)+' 0 '+f2(-len)+'" fill="none" stroke="#6F8579" stroke-width="1.3"/>',k;
  for(k=1;k<8;k++){var y=-len*k/8,x=len*.12*Math.sin(Math.PI*k/8)*.9,rr=8.5-k*.5;s+='<ellipse cx="'+f2(x+(k%2?rr*.9:-rr*.9))+'" cy="'+f2(y)+'" rx="'+f2(rr)+'" ry="'+f2(rr*.82)+'" fill="'+grad(mix("#A9BDB2","#ffffff",R()*.2))+'" stroke="#7E968A" stroke-width=".6"/>';}return s;}
function hojaF(len,c){return '<path d="M0 0 C'+f2(len*.3)+' '+f2(-len*.3)+' '+f2(len*.2)+' '+f2(-len*.8)+' 0 '+f2(-len)+' C'+f2(-len*.2)+' '+f2(-len*.8)+' '+f2(-len*.3)+' '+f2(-len*.3)+' 0 0Z" fill="'+lgrad(c)+'" stroke="'+mix(c,"#102010",.3)+'" stroke-opacity=".5" stroke-width=".7"/><path d="M0 0 L0 '+f2(-len*.92)+'" stroke="'+mix(c,"#ffffff",.35)+'" stroke-width=".9" opacity=".8"/>';}
function lavandaF(len,R){var s='<path d="M0 0 L0 '+f2(-len)+'" stroke="#7E8F72" stroke-width="1.2"/>',k;for(k=0;k<12;k++){var y=-len*(.45+k*.045);s+='<ellipse cx="'+(k%2?2.6:-2.6)+'" cy="'+f2(y)+'" rx="2.6" ry="4" fill="'+mix("#8C72B5","#B9A6D9",R())+'"/>';}return s;}
function pampaF(len){return '<path d="M0 0 L0 '+f2(-len*.5)+'" stroke="#B9A47E" stroke-width="1.2"/><path d="M0 '+f2(-len*.48)+' C'+f2(len*.12)+' '+f2(-len*.65)+' '+f2(len*.1)+' '+f2(-len*.92)+' 0 '+f2(-len)+' C'+f2(-len*.1)+' '+f2(-len*.92)+' '+f2(-len*.12)+' '+f2(-len*.65)+' 0 '+f2(-len*.48)+'Z" fill="'+lgrad("#E3D3B4")+'" opacity=".9"/>';}

var FOCALES={rosa:rosaF,peonia:peoniaF,ranunculo:ranF,anemona:anemonaF,margarita:margF,girasol:girasolF,tulipan:tulipanF};
function elige(o,R){var sel=(o.flores||[]).filter(function(x){return FOCALES[x];});
  if(!sel.length){var w=[["rosa",.32],["ranunculo",.2],["peonia",.16],["anemona",.12],["margarita",.1],["tulipan",.1]],x=R(),acc=0,i;for(i=0;i<w.length;i++){acc+=w[i][1];if(x<acc)return w[i][0];}return "rosa";}
  return sel[Math.floor(R()*sel.length)];}
function color(tipo,P,R){if(tipo==="girasol")return "#F6C443";if(tipo==="margarita"&&R()<.6)return "#FFFFFF";return P[Math.floor(R()*P.length)];}
function flores(o,cx,cy,rx,ry,n,base,P,R,bajo){
  var pts=[],k,g=2.39996;
  for(k=0;k<n;k++){var t=Math.sqrt((k+.5)/n),a=k*g;pts.push({x:cx+Math.cos(a)*rx*t,y:cy+Math.sin(a)*ry*t*(bajo?.8:1),d:t});}
  pts.sort(function(a,b){return b.d-a.d||a.y-b.y;});
  var s="",i=0;
  pts.forEach(function(p){var tp=elige(o,R),c=color(tp,P,R),r=base*(.8+R()*.4)*(1-p.d*.1)*(tp==="peonia"?1.18:tp==="margarita"?.82:1);
    s+='<g transform="translate('+f2(p.x)+' '+f2(p.y)+') rotate('+f2(R()*360)+')"><g class="fl-in" style="--d:'+(i++*35)+'ms">'+FOCALES[tp](r,c,R)+'</g></g>';});
  var pan=(o.flores||[]).indexOf("paniculata")>-1||!(o.flores||[]).length;
  if(pan){for(k=0;k<Math.round(n/3);k++){var a2=R()*6.283,t2=.55+R()*.5;s+='<g transform="translate('+f2(cx+Math.cos(a2)*rx*t2)+' '+f2(cy+Math.sin(a2)*ry*t2)+')"><g class="fl-in" style="--d:'+(i++*30)+'ms">'+paniculataF(14+R()*8,R)+'</g></g>';}}
  return s;
}
function verdes(o,cx,cy,n,len,spread,R,start){
  var fl=o.flores||[],tipos=[];
  if(!fl.length||fl.indexOf("eucalipto")>-1)tipos.push("euca","euca");
  if(fl.indexOf("lavanda")>-1)tipos.push("lav","lav","lav");
  tipos.push("hoja");if(!fl.length)tipos.push("pampa");
  var s="",k;for(k=0;k<n;k++){var ang=(start||0)+(k/(n-1||1)-.5)*spread+(R()-.5)*10,tp=tipos[Math.floor(R()*tipos.length)],L=len*(.8+R()*.4);
    var body=tp==="euca"?eucaF(L,R):tp==="lav"?lavandaF(L*.9,R):tp==="pampa"?pampaF(L):hojaF(L*.55,HOJAS[Math.floor(R()*HOJAS.length)]);
    s+='<g transform="translate('+cx+' '+cy+') rotate('+f2(ang)+')">'+body+'</g>';}
  return s;
}
function tarjeta(txt){
  if(!txt) return "";
  var t=txt.length>22?txt.slice(0,21)+"…":txt;
  t=t.replace(/[<&>"]/g,function(c){return{"<":"&lt;","&":"&amp;",">":"&gt;",'"':"&quot;"}[c];});
  return '<g transform="translate(300 318) rotate(8)" filter="url(#sombra)"><path d="M-40 -30 Q -60 -60 -78 -64" fill="none" stroke="#B9A47E" stroke-width="1"/><rect x="-40" y="-36" width="104" height="58" rx="4" fill="#FBFAF5" stroke="#E2D6BF"/><circle cx="-31" cy="-27" r="3" fill="none" stroke="#B9A47E"/><text x="12" y="-2" text-anchor="middle" font-family="Gloock,Georgia,serif" font-size="9.5" fill="#1E3A2B">'+t+'</text><path d="M-20 10 h64" stroke="#E2D6BF"/></g>';
}
function sello(x,y,r){return '<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="#fff" stroke="#E4DCCC"/><text y="1.5" text-anchor="middle" font-family="Gloock,Georgia,serif" font-size="'+f2(r*.42)+'" fill="#1E3A2B">el atelier</text><text y="'+f2(r*.45)+'" text-anchor="middle" font-family="Familjen Grotesk,Arial,sans-serif" font-size="'+f2(r*.15)+'" letter-spacing="1" fill="#5E7356">DE LAS FLORES</text></g>';}
var BASE='<filter id="sombra" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#1E3A2B" flood-opacity=".18"/></filter>'+
 '<filter id="suelo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>'+
 '<linearGradient id="kraft" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B48F63"/><stop offset=".35" stop-color="#D2B38A"/><stop offset=".6" stop-color="#C9A77C"/><stop offset="1" stop-color="#A9855A"/></linearGradient>'+
 '<linearGradient id="kraft2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#A27D52"/><stop offset=".5" stop-color="#BE9B70"/><stop offset="1" stop-color="#9C774D"/></linearGradient>'+
 '<linearGradient id="caja" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#16301F"/><stop offset=".4" stop-color="#2A4D3A"/><stop offset="1" stop-color="#14281C"/></linearGradient>'+
 '<linearGradient id="loza" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#DCD3C2"/><stop offset=".4" stop-color="#F3EEE4"/><stop offset="1" stop-color="#D2C8B5"/></linearGradient>';

function dibuja(o){
  DEF={};
  var R=rnd(o.seed||7),tono=o.t,sz=+o.s||2,sc=[.82,.94,1.06][sz-1],s="";
  var P=PAL[tono]||PAL.rosa;
  if((o.flores||[]).indexOf("lavanda")>-1&&tono==="sorpresa")P=PAL.malva;
  if(o.f==="caja"){
    s+='<ellipse cx="200" cy="440" rx="120" ry="12" fill="#1E3A2B" opacity=".22" filter="url(#suelo)"/>';
    s+=verdes(o,200,290,9,120*sc,170,R);
    s+='<g filter="url(#sombra)">'+flores(o,200,246,122*sc,62*sc,[16,22,30][sz-1],33*sc,P,R,true)+'</g>';
    s+='<path d="M86 296 L94 408 Q200 438 306 408 L314 296 Q200 322 86 296Z" fill="url(#caja)"/><path d="M86 296 Q200 322 314 296" fill="none" stroke="#3B6A50" stroke-width="4"/><path d="M94 408 Q200 438 306 408" fill="none" stroke="#0F2016" stroke-width="2"/>';
    s+='<text x="200" y="366" text-anchor="middle" font-family="Gloock,Georgia,serif" font-size="30" fill="#F1F3EE">el atelier</text><text x="200" y="386" text-anchor="middle" font-family="Familjen Grotesk,Arial,sans-serif" font-size="9" letter-spacing="3" fill="#C9A77C">DE LAS FLORES</text>';
  } else if(o.f==="centro"){
    s+='<ellipse cx="200" cy="432" rx="160" ry="12" fill="#1E3A2B" opacity=".2" filter="url(#suelo)"/>';
    s+=verdes(o,200,350,11,120*sc,210,R,0);
    s+='<g filter="url(#sombra)">'+flores(o,200,320,150*sc,46*sc,[14,20,28][sz-1],27*sc,P,R,true)+'</g>';
    s+='<path d="M96 352 Q200 372 304 352 L284 418 Q200 436 116 418 Z" fill="url(#loza)"/><path d="M96 352 Q200 372 304 352" fill="none" stroke="#CFC3AC" stroke-width="2"/><path d="M112 394 Q200 410 288 394" fill="none" stroke="#C9A77C" stroke-width="2.5"/>';
  } else if(o.f==="planta"){
    s+='<ellipse cx="200" cy="446" rx="90" ry="10" fill="#1E3A2B" opacity=".22" filter="url(#suelo)"/>';
    var k,n=[9,12,15][sz-1];for(k=0;k<n;k++){var ang=-80+k*160/(n-1)+(R()-.5)*14,len=(120+R()*90)*sc;
      s+='<g transform="translate(200 330) rotate('+f2(ang)+')"><g class="fl-in" style="--d:'+(k*40)+'ms">'+hojaF(len,HOJAS[k%HOJAS.length])+'</g></g>';}
    s+='<path d="M140 326 L260 326 L246 444 Q200 452 154 444 Z" fill="url(#loza)"/><rect x="134" y="318" width="132" height="16" rx="4" fill="#E6DECF"/><path d="M146 380 Q200 392 254 380" fill="none" stroke="#1E3A2B" stroke-width="2"/>';
  } else {
    s+='<ellipse cx="200" cy="462" rx="70" ry="9" fill="#1E3A2B" opacity=".25" filter="url(#suelo)"/>';
    s+='<path d="M84 166 Q200 150 316 166 L232 400 L168 400 Z" fill="url(#kraft2)"/>';
    s+=verdes(o,200,252,11,175*sc,150,R);
    s+='<g filter="url(#sombra)">'+flores(o,200,178,100*sc,76*sc,[10,16,22][sz-1],32*sc,P,R)+'</g>';
    var st="",k2;for(k2=0;k2<9;k2++){var x=188+k2*3;st+='<path d="M'+x+' 400 L'+f2(x-12+k2*3)+' 468" stroke="'+HOJAS[k2%4]+'" stroke-width="3" stroke-linecap="round"/>';}
    s+=st;
    s+='<path d="M106 260 Q200 300 294 260 L234 404 L166 404 Z" fill="url(#kraft)"/><path d="M106 260 Q200 300 294 260" fill="none" stroke="#E2C9A2" stroke-width="2"/><path d="M146 298 L182 402 M254 298 L218 402 M200 290 L200 404" stroke="#A9855A" stroke-width="1" opacity=".5"/>';
    s+='<g transform="translate(200 402)"><ellipse cx="-20" cy="0" rx="22" ry="8" fill="none" stroke="#EADBB8" stroke-width="3" transform="rotate(-18)"/><ellipse cx="20" cy="0" rx="22" ry="8" fill="none" stroke="#EADBB8" stroke-width="3" transform="rotate(18)"/><path d="M-4 2 L-16 34 M4 2 L18 32 M0 2 L2 38" stroke="#EADBB8" stroke-width="2.2" stroke-linecap="round"/><circle r="5" fill="#EADBB8"/></g>';
    s+='<g filter="url(#sombra)">'+sello(200,338,22)+'</g>';
  }
  if(o.f!=="planta") s+=tarjeta(o.tarjeta);
  var defs=BASE;for(var key in DEF)defs+=DEF[key];
  return '<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>'+defs.replace(/id="/g,'id="'+'u'+(++uid)+'-').replace(/url\(#/g,'url(#u'+uid+'-')+'</defs>'+s.replace(/url\(#/g,'url(#u'+uid+'-')+'</svg>';
}
function pinta(el,o){el.innerHTML=dibuja(o);}
/* ---------- fondo con capas: ramas y flores en acuarela a distintas profundidades */
function envuelve(s,vb){var defs=BASE;for(var key in DEF)defs+=DEF[key];var u=++uid;
  return '<svg viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>'+defs.replace(/id="/g,'id="u'+u+'-').replace(/url\(#/g,'url(#u'+u+'-')+'</defs>'+s.replace(/url\(#/g,'url(#u'+u+'-')+'</svg>';}
function tallo(R,P,tipo){
  DEF={};var s="",k,len=300+R()*120,cur=(R()-.5)*90;
  s+='<path d="M0 0 Q'+f2(cur)+' '+f2(-len*.5)+' '+f2(cur*.4)+' '+f2(-len)+'" fill="none" stroke="#6E8268" stroke-width="2.2" stroke-linecap="round"/>';
  for(k=1;k<6;k++){var t=k/6,x=cur*2*t*(1-t)*.9,y=-len*t,lado=k%2?1:-1;
    s+='<g transform="translate('+f2(x)+' '+f2(y)+') rotate('+f2(lado*(55-t*20))+')">'+(tipo==="euca"?eucaF(70,R):hojaF(58*(1.1-t*.5),HOJAS[k%4]))+'</g>';}
  var top='<g transform="translate('+f2(cur*.4)+' '+f2(-len)+') rotate('+f2(R()*360)+')">';
  if(tipo==="euca") s+='<g transform="translate('+f2(cur*.4)+' '+f2(-len)+')">'+eucaF(90,R)+'</g>';
  else if(tipo==="lav"){s+='<g transform="translate('+f2(cur*.4)+' '+f2(-len+40)+')">'+lavandaF(120,R)+'</g>';}
  else {var c=P[Math.floor(R()*P.length)];s+=top+(tipo==="peonia"?peoniaF(58,c,R):tipo==="anemona"?anemonaF(46,c,R):rosaF(50,c,R))+'</g>';
    s+='<g transform="translate('+f2(cur*.3+18)+' '+f2(-len*.82)+') rotate('+f2(R()*360)+')">'+rosaF(24,mix(c,"#ffffff",.3),R)+'</g>';}
  return envuelve(s,(-140)+' '+(-len-90)+' 280 '+(len+100));
}
(function capas(){
  var body=document.body,cont=document.createElement("div");cont.className="capas";cont.setAttribute("aria-hidden","true");
  var R=rnd(2026),tipos=["rosa","euca","peonia","lav","anemona","euca","rosa"],pals=[PAL.rosa,PAL.blanco,PAL.malva,PAL.rosa,PAL.calido];
  var H=Math.max(document.documentElement.scrollHeight,innerHeight),movil=innerWidth<700,paso=movil?900:620,i=0,y;
  for(y=120;y<H-200;y+=paso*(.8+R()*.4)){
    var lado=i%2?"d":"i",lejos=R()<.45,el=document.createElement("div");
    el.className="ct ct-"+lado+(lejos?" lejos":" cerca");
    el.style.top=Math.round(y)+"px";
    var w=lejos?(movil?170:400):(movil?120:270);el.style.width=w+"px";
    el.style.setProperty("--g",(lado==="i"?-1:1)*(8+R()*18)+"deg");
    el.dataset.p=lejos?".06":".16";
    el.innerHTML=tallo(R,pals[i%pals.length],tipos[i%tipos.length]);
    cont.appendChild(el);i++;}
  body.insertBefore(cont,body.firstChild.nextSibling);
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var els=[].slice.call(cont.children),tk=false;
  var mueve=function(){var sy=scrollY;els.forEach(function(e){e.style.transform="translate3d(0,"+f2(-sy*e.dataset.p)+"px,0) rotate(var(--g))";});tk=false;};
  addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(mueve);}},{passive:true});mueve();
})();

$$("[data-ramo]").forEach(function(el){if(!el.hasAttribute("data-live")) pinta(el,{f:el.dataset.f,t:el.dataset.t,s:el.dataset.s,seed:+el.dataset.seed});});

/* ---------- hero: mini creador */
var mini=$("[data-mini]");
if(mini){
  var hr=$(".hero [data-ramo]"),go=$("[data-mini-go]"),sd=7;
  var upd=function(){var f=mini.querySelector("input[name=f]:checked").value,t=mini.querySelector("input[name=t]:checked").value;sd++;
    pinta(hr,{f:f,t:t,s:2,seed:sd});go.href="encargos.html?f="+f+"&t="+t+"&v="+V;
    go.textContent={ramo:"Encargar este ramo",caja:"Encargar esta caja",centro:"Encargar este centro"}[f];};
  mini.addEventListener("change",upd);
}

/* ---------- fechas que se encargan con tiempo */
var fl=$("[data-fechas]");
if(fl){
  var hoy=new Date();hoy.setHours(0,0,0,0);
  var madre=function(y){var d=new Date(y,4,1);while(d.getDay()!==0)d.setDate(d.getDate()+1);return d;};
  var F=[
    {k:"navidad",n:"Centros de Navidad",d:function(y){return new Date(y,11,24);},t:"Para la mesa de Nochebuena y las comidas de esos días.",o:"navidad",f:"centro"},
    {k:"sv",n:"San Valentín",d:function(y){return new Date(y,1,14);},t:"El día con más ramos del año. Encárgalo y te lo tienen listo.",o:"amor",f:"ramo"},
    {k:"padre",n:"Día del Padre",d:function(y){return new Date(y,2,19);},t:"Una planta que dure, o un ramo sin complicaciones.",o:"porque",f:"planta"},
    {k:"madre",n:"Día de la Madre",d:madre,t:"El primer domingo de mayo. Las cajas de flores vuelan.",o:"madre",f:"caja"},
    {k:"santos",n:"Todos los Santos",d:function(y){return new Date(y,10,1);},t:"Ramos y centros para llevar al cementerio.",o:"condolencia",f:"centro"}
  ];
  var MES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var L=F.map(function(x){var d=x.d(hoy.getFullYear());if(d<hoy)d=x.d(hoy.getFullYear()+1);return{x:x,d:d};}).sort(function(a,b){return a.d-b.d;}).slice(0,4);
  fl.innerHTML=L.map(function(it){var dd=Math.round((it.d-hoy)/864e5);
    return '<li><span class="fd">'+it.d.getDate()+'</span><span class="fm">'+MES[it.d.getMonth()]+'</span><h3>'+it.x.n+'</h3><p>'+it.x.t+'</p><span class="falta">'+(dd===0?"Es hoy":dd===1?"Es mañana":"Faltan "+dd+" días")+'</span><a href="encargos.html?o='+it.x.o+'&f='+it.x.f+'&v='+V+'">Encargar para ese día</a></li>';}).join("");
}

/* ---------- formulario de encargo */
var enc=$("[data-enc]");
if(enc){
  var live=$("[data-live]"),res=$("[data-res]"),btn=$("[data-enviar]"),err=$("[data-err]");
  var q=new URLSearchParams(location.search);
  ["f","t","s"].forEach(function(k){var v=q.get(k);if(v){var i=enc.querySelector('input[name="'+k+'"][value="'+v+'"]');if(i)i.checked=true;}});
  var dIn=enc.querySelector("[name=dia]"),fr=enc.querySelector("[name=franja]"),av=$("[data-dia-av]");
  var iso=function(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
  var t0=new Date();dIn.min=iso(t0);var mx=new Date();mx.setDate(mx.getDate()+90);dIn.max=iso(mx);
  var lab=function(n){var l=enc.querySelector('input[name="'+n+'"]:checked');return l?l.parentElement.querySelector("span").textContent:"";};
  var seed=11;
  var modo=function(){return enc.querySelector("[name=modo]:checked").value;};
  var floresSel=function(){return modo()==="elijo"?$$("input[name=flor]:checked",enc).map(function(i){return i.value;}):[];};
  var nombresFlores=function(){return $$("input[name=flor]:checked",enc).map(function(i){return i.parentElement.querySelector("span").textContent;});};
  var bloque=$("[data-elijo]");
  var DIAS=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],MES2=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var fechaTxt=function(v){if(!v)return"";var p=v.split("-"),d=new Date(+p[0],+p[1]-1,+p[2]);return DIAS[dia(d)]+" "+d.getDate()+" de "+MES2[d.getMonth()];};
  var franjas=function(){
    var v=dIn.value;fr.innerHTML="";av.hidden=true;
    if(!v){fr.innerHTML='<option value="">Elige primero el día</option>';return;}
    var p=v.split("-"),d=new Date(+p[0],+p[1]-1,+p[2]),tr=H[dia(d)]||[];
    if(!tr.length){fr.innerHTML='<option value="">Ese día está cerrado</option>';av.textContent="Los domingos la tienda está cerrada. Elige otro día.";av.hidden=false;return;}
    var now=new Date(),mNow=now.getHours()*60+now.getMinutes(),esHoy=iso(now)===v,ops=[];
    tr.forEach(function(t,i){
      var desde=min(t[0]);if(esHoy)desde=Math.max(desde,Math.ceil((mNow+120)/30)*30);
      if(desde<min(t[1]))ops.push('<option value="'+(i?"tarde":"mañana")+'|'+t[0]+'|'+t[1]+'">'+(i?"Por la tarde":"Por la mañana")+" ("+t[0]+" – "+t[1]+")</option>");});
    if(!ops.length){fr.innerHTML='<option value="">Hoy ya no da tiempo</option>';av.textContent="Para hoy ya no da tiempo a prepararlo. Elige mañana u otro día.";av.hidden=false;return;}
    fr.innerHTML=ops.join("");
    if(esHoy){av.textContent="Para hoy, mejor confírmalo también por teléfono: "+TEL.replace(/(\d{3})(\d{2})(\d{2})(\d{2})/,"$1 $2 $3 $4")+".";av.hidden=false;}
  };
  var resumen=function(redraw){
    var o={flores:floresSel(),f:enc.querySelector("[name=f]:checked").value,t:enc.querySelector("[name=t]:checked").value,s:enc.querySelector("[name=s]:checked").value,tarjeta:enc.querySelector("[name=tarjeta]").value.trim(),seed:seed};
    if(redraw!==false)pinta(live,o);
    var frv=fr.value?fr.options[fr.selectedIndex].text:"";
    var fs=floresSel();var rows=[["Flores",modo()==="libre"?"Libre elección de la tienda":(fs.length?nombresFlores().join(", "):"A tu gusto")],["Formato",lab("f")+" · "+lab("s").toLowerCase()],["Tonos",lab("t")],["Recogida",dIn.value?fechaTxt(dIn.value)+(frv?", "+frv.split(" (")[0].toLowerCase():""):"Sin elegir"]];
    res.innerHTML=rows.map(function(r){return"<dt>"+r[0]+"</dt><dd>"+r[1]+"</dd>";}).join("");
  };
  enc.addEventListener("change",function(e){if(e.target.name==="modo")bloque.hidden=modo()!=="elijo";if(e.target.name==="dia")franjas();if(["f","t","s","flor","modo"].indexOf(e.target.name)>-1)seed++;resumen(e.target.name!=="dia"&&e.target.name!=="franja"&&e.target.name!=="nombre"&&e.target.name!=="tel"&&e.target.name!=="nota");});
  var tt;enc.querySelector("[name=como]").addEventListener("input",function(){});enc.querySelector("[name=tarjeta]").addEventListener("input",function(){clearTimeout(tt);tt=setTimeout(function(){resumen();},350);});
  franjas();resumen();
  var dlg=$("[data-ok]");
  $("[data-ok-x]").addEventListener("click",function(){dlg.close();});
  btn.addEventListener("click",function(){
    err.textContent="";
    var nom=enc.querySelector("[name=nombre]").value.trim();
    if(!dIn.value||!fr.value){err.textContent="Elige el día y la hora a la que pasarás a recogerlo.";dIn.scrollIntoView({behavior:"smooth",block:"center"});return;}
    if(!nom){err.textContent="Escribe tu nombre para que sepan de quién es el encargo.";enc.querySelector("[name=nombre]").focus();return;}
    var telv=enc.querySelector("[name=tel]").value.replace(/\D/g,"");if(telv.length<9){err.textContent="Escribe tu teléfono para que puedan confirmarte el encargo.";enc.querySelector("[name=tel]").focus();return;}
    var c="AT-"+String(Date.now()).slice(-5),tj=enc.querySelector("[name=tarjeta]").value.trim(),tel=enc.querySelector("[name=tel]").value.trim(),nota=enc.querySelector("[name=nota]").value.trim();
    var frv=fr.options[fr.selectedIndex].text;
    var msg="Hola, quiero hacer un encargo desde la web ("+c+"):\n"+
      "• Formato: "+lab("f")+", "+lab("s").toLowerCase()+"\n• Tonos: "+lab("t")+
      "\n• Flores: "+(modo()==="libre"?"libre elección de la tienda":(nombresFlores().join(", ")||"a vuestro gusto"))+(enc.querySelector("[name=como]").value.trim()?"\n• Cómo lo quiero: "+enc.querySelector("[name=como]").value.trim():"")+(tj?"\n• Tarjeta: \""+tj+"\"":"")+(nota?"\n• Nota: "+nota:"")+
      "\n• Recogida en la tienda: "+fechaTxt(dIn.value)+", "+frv.toLowerCase()+
      "\n• Nombre: "+nom+(tel?" · Tel. "+tel:"")+
      "\n\n¿Me confirmáis precio y disponibilidad? Gracias.";
    var url="https://wa.me/34"+TEL+"?text="+encodeURIComponent(msg);
    window.open(url,"_blank","noopener");
    $("[data-ok-c]").textContent=c;$("[data-ok-l]").href=url;
    if(dlg.showModal)dlg.showModal();
  });
}

/* ---------- presupuesto de boda */
var bf=$("[data-boda]");
if(bf){
  var fe=bf.querySelector("[name=fecha]"),hoy2=new Date();fe.min=hoy2.toISOString().slice(0,10);
  bf.addEventListener("submit",function(e){
    e.preventDefault();var er=bf.querySelector("[data-err]");er.textContent="";
    var g=function(n){return bf.querySelector("[name="+n+"]").value.trim();};
    if(!g("fecha")||!g("nombre")){er.textContent="Indicad al menos la fecha de la boda y vuestros nombres.";return;}
    var p=g("fecha").split("-"),pide=$$("input[name=pide]:checked",bf).map(function(i){return i.value;});
    var msg="Hola, os escribimos desde la web para pedir presupuesto de flores de boda:\n"+
      "• Fecha: "+p[2]+"/"+p[1]+"/"+p[0]+(g("lugar")?"\n• Lugar: "+g("lugar"):"")+(g("inv")?"\n• Invitados: unos "+g("inv"):"")+
      (pide.length?"\n• Necesitamos: "+pide.join(", "):"")+(g("estilo")?"\n• Estilo: "+g("estilo"):"")+
      "\n• Somos: "+g("nombre")+"\n\n¿Cuándo podríamos pasar por la tienda a verlo?";
    window.open("https://wa.me/34"+TEL+"?text="+encodeURIComponent(msg),"_blank","noopener");
  });
}
})();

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

/* ---------- el dibujo de las flores */
function rnd(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hx(h){h=h.replace("#","");return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)];}
function mix(a,b,t){var x=hx(a),y=hx(b);return "#"+[0,1,2].map(function(i){var v=Math.round(x[i]+(y[i]-x[i])*t);return(v<16?"0":"")+v.toString(16);}).join("");}
var PAL = {
  blanco:{f:["#FFFFFF","#F6F3EA","#EEF2E6","#FBFAF5"],c:"#D9C05A",x:["#E9EEDF","#DCE6D2"]},
  rosa:{f:["#F2C4C4","#E79CA5","#F7DCD6","#D9788A","#FBE9E4"],c:"#C9A44A",x:["#F7DCD6","#EFD6CF"]},
  malva:{f:["#B79BCB","#8E6BAA","#D8C7E6","#6E4E8C","#EFE6F5"],c:"#E8D27A",x:["#D8C7E6","#E6DCEF"]},
  calido:{f:["#F2A65A","#F6C453","#E8704A","#F9DFA4","#F4B183"],c:"#7A4A1E",x:["#F9DFA4","#F3D3A6"]},
  sorpresa:{f:["#F2C4C4","#F6C453","#B79BCB","#FFFFFF","#E8704A","#D9788A"],c:"#C9A44A",x:["#F7DCD6","#E9EEDF"]}
};
var VERDES=["#5E7356","#7E9474","#93AB8C","#4C6347"], EUCA="#9DB3A8", PAMPA="#E8DBC3";
function f2(n){return Math.round(n*10)/10}
function rosaF(r,c){var d=mix(c,"#3a1f22",.28),l=mix(c,"#ffffff",.35);
  return '<circle r="'+f2(r)+'" fill="'+c+'"/><circle r="'+f2(r*.78)+'" cx="'+f2(r*.05)+'" fill="none" stroke="'+d+'" stroke-opacity=".35" stroke-width="'+f2(r*.1)+'"/>'+
  '<path d="M'+f2(-r*.45)+' 0a'+f2(r*.45)+' '+f2(r*.45)+' 0 1 1 '+f2(r*.62)+' '+f2(r*.32)+'a'+f2(r*.28)+' '+f2(r*.28)+' 0 1 1 '+f2(-r*.36)+' '+f2(-r*.3)+'" fill="none" stroke="'+d+'" stroke-opacity=".45" stroke-width="'+f2(r*.09)+'" stroke-linecap="round"/>'+
  '<circle r="'+f2(r*.16)+'" cx="'+f2(r*.08)+'" cy="'+f2(-r*.05)+'" fill="'+l+'"/>';}
function ranF(r,c){var s="",k;for(k=0;k<5;k++){s+='<circle r="'+f2(r*(1-k*.19))+'" cy="'+f2(k*r*.04)+'" fill="'+(k%2?mix(c,"#ffffff",.3):mix(c,"#2b1a20",k*.05))+'"/>';}return s+'<circle r="'+f2(r*.12)+'" fill="'+mix(c,"#203018",.55)+'"/>';}
function margF(r,c,cc,R){var s="",n=9+Math.floor(R()*4),k;for(k=0;k<n;k++){s+='<ellipse rx="'+f2(r*.26)+'" ry="'+f2(r*.6)+'" cy="'+f2(-r*.48)+'" transform="rotate('+f2(k*360/n)+')" fill="'+c+'" stroke="'+mix(c,"#5a4a3a",.25)+'" stroke-opacity=".3" stroke-width=".6"/>';}
  return s+'<circle r="'+f2(r*.3)+'" fill="'+cc+'"/><circle r="'+f2(r*.3)+'" fill="none" stroke="'+mix(cc,"#000",.3)+'" stroke-dasharray="1 2" stroke-width="'+f2(r*.08)+'"/>';}
function bayasF(r,c,R){var s="",k;for(k=0;k<9;k++){var a=R()*6.28,d=R()*r*.8;s+='<circle cx="'+f2(Math.cos(a)*d)+'" cy="'+f2(Math.sin(a)*d)+'" r="'+f2(r*(.16+R()*.1))+'" fill="'+mix(c,"#ffffff",R()*.3)+'"/>';}return s;}
function eucaF(len,ang,R){var s='<g transform="rotate('+f2(ang)+')"><path d="M0 0 Q '+f2(len*.15)+' '+f2(-len*.5)+' 0 '+f2(-len)+'" fill="none" stroke="#6F8579" stroke-width="1.6"/>',k;
  for(k=1;k<7;k++){var y=-len*k/7,x=len*.15*Math.sin(Math.PI*k/7)*.8;s+='<ellipse cx="'+f2(x+(k%2?7:-7))+'" cy="'+f2(y)+'" rx="7.5" ry="6" fill="'+mix(EUCA,"#ffffff",R()*.25)+'" stroke="#7E968A" stroke-width=".6"/>';}return s+'</g>';}
function hojaF(len,ang,c){return '<g transform="rotate('+f2(ang)+')"><path d="M0 0 C '+f2(len*.32)+' '+f2(-len*.3)+' '+f2(len*.22)+' '+f2(-len*.8)+' 0 '+f2(-len)+' C '+f2(-len*.22)+' '+f2(-len*.8)+' '+f2(-len*.32)+' '+f2(-len*.3)+' 0 0Z" fill="'+c+'"/><path d="M0 0 L0 '+f2(-len*.92)+'" stroke="'+mix(c,"#ffffff",.25)+'" stroke-width="1.1"/></g>';}
function pampaF(len,ang){return '<g transform="rotate('+f2(ang)+')"><path d="M0 0 L0 '+f2(-len*.55)+'" stroke="#B9A47E" stroke-width="1.3"/><ellipse cy="'+f2(-len*.78)+'" rx="'+f2(len*.09)+'" ry="'+f2(len*.26)+'" fill="'+PAMPA+'"/><path d="M0 '+f2(-len*.55)+' L0 '+f2(-len)+'" stroke="#D3C19E" stroke-width="1"/></g>';}

function flores(cx,cy,rx,ry,n,base,P,R,bajo){
  var pts=[],k,g=2.39996;
  for(k=0;k<n;k++){var t=Math.sqrt((k+.5)/n),a=k*g;pts.push({x:cx+Math.cos(a)*rx*t,y:cy+Math.sin(a)*ry*t*(bajo?.8:1),d:t});}
  pts.sort(function(a,b){return b.d-a.d||a.y-b.y;});
  var s="",i=0;
  pts.forEach(function(p){
    var c=P.f[Math.floor(R()*P.f.length)],r=base*(.78+R()*.42)*(1-p.d*.12),tp=R(),body;
    if(tp<.42) body=rosaF(r,c); else if(tp<.62) body=ranF(r*.92,c); else if(tp<.86) body=margF(r*1.05,c,P.c,R); else body=bayasF(r*.9,P.x[Math.floor(R()*P.x.length)],R);
    s+='<g transform="translate('+f2(p.x)+' '+f2(p.y)+') rotate('+f2(R()*360)+')"><g class="fl-in" style="--d:'+(i++*35)+'ms">'+body+'</g></g>';
  });
  return s;
}
function verdes(cx,cy,n,len,spread,R,start){
  var s="",k;for(k=0;k<n;k++){var ang=(start||-90)+(k/(n-1||1)-.5)*spread+(R()-.5)*10,tp=R();
    var g='<g transform="translate('+cx+' '+cy+')">'+(tp<.45?eucaF(len*(.8+R()*.4),ang+90,R):tp<.7?pampaF(len*(.9+R()*.4),ang+90):hojaF(len*(.45+R()*.25),ang+90,VERDES[Math.floor(R()*VERDES.length)]))+'</g>';
    s+=g;}
  return s;
}
function tarjeta(txt){
  if(!txt) return "";
  var t=txt.length>22?txt.slice(0,21)+"…":txt;
  t=t.replace(/[<&>"]/g,function(c){return{"<":"&lt;","&":"&amp;",">":"&gt;",'"':"&quot;"}[c];});
  return '<g transform="translate(300 318) rotate(8)"><path d="M-40 -30 Q -60 -60 -78 -64" fill="none" stroke="#B9A47E" stroke-width="1"/><rect x="-40" y="-36" width="104" height="58" rx="6" fill="#FBFAF5" stroke="#D9CBB0"/><circle cx="-31" cy="-27" r="3" fill="none" stroke="#B9A47E"/><text x="12" y="-2" text-anchor="middle" font-family="Gloock,Georgia,serif" font-size="9.5" fill="#1E3A2B">'+t+'</text><path d="M-20 10 h64" stroke="#E2D6BF"/></g>';
}
function sello(x,y,r){return '<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="#fff" stroke="#E4DCCC"/><text y="1.5" text-anchor="middle" font-family="Gloock,Georgia,serif" font-size="'+f2(r*.42)+'" fill="#1E3A2B">el atelier</text><text y="'+f2(r*.45)+'" text-anchor="middle" font-family="Familjen Grotesk,Arial,sans-serif" font-size="'+f2(r*.15)+'" letter-spacing="1" fill="#5E7356">DE LAS FLORES</text></g>';}

function dibuja(o){
  var R=rnd(o.seed||7),P=PAL[o.t]||PAL.rosa,sz=+o.s||2,sc=[.8,.92,1.06][sz-1],s="";
  if(o.f==="caja"){
    s+='<ellipse cx="200" cy="452" rx="128" ry="14" fill="#1E3A2B" opacity=".12"/>';
    s+=verdes(200,292,9,120*sc,170,R);
    s+=flores(200,250,118*sc,58*sc,[14,20,28][sz-1],30*sc,P,R,true);
    s+='<path d="M86 296 L94 408 Q200 438 306 408 L314 296 Q200 322 86 296Z" fill="#1E3A2B"/><path d="M86 296 Q200 322 314 296" fill="none" stroke="#2F5541" stroke-width="5"/>';
    s+='<path d="M94 408 Q200 438 306 408" fill="none" stroke="#14281D" stroke-width="2"/>';
    s+='<text x="200" y="366" text-anchor="middle" font-family="Gloock,Georgia,serif" font-size="30" fill="#F1F3EE">el atelier</text><text x="200" y="386" text-anchor="middle" font-family="Familjen Grotesk,Arial,sans-serif" font-size="9" letter-spacing="3" fill="#C9A77C">DE LAS FLORES</text>';
  } else if(o.f==="centro"){
    s+='<ellipse cx="200" cy="440" rx="170" ry="14" fill="#1E3A2B" opacity=".1"/>';
    s+=verdes(200,350,9,110*sc,200,R,-90);
    s+=flores(200,322,150*sc,46*sc,[14,20,28][sz-1],25*sc,P,R,true);
    s+='<path d="M96 352 Q200 372 304 352 L284 418 Q200 436 116 418 Z" fill="#E9E2D3"/><path d="M96 352 Q200 372 304 352" fill="none" stroke="#D5CBB6" stroke-width="2"/><path d="M110 392 Q200 408 290 392" fill="none" stroke="#C9A77C" stroke-width="3"/>';
  } else if(o.f==="planta"){
    s+='<ellipse cx="200" cy="452" rx="90" ry="12" fill="#1E3A2B" opacity=".12"/>';
    var k,n=[9,12,15][sz-1];for(k=0;k<n;k++){var ang=-80+k*160/(n-1)+(R()-.5)*14,len=(110+R()*90)*sc;
      s+='<g transform="translate(200 330)"><g class="fl-in" style="--d:'+(k*40)+'ms">'+hojaF(len,ang,VERDES[k%VERDES.length])+'</g></g>';}
    s+='<path d="M140 326 L260 326 L246 444 Q200 452 154 444 Z" fill="#EDE6DA"/><path d="M136 320 h128 v16 h-128z" rx="4" fill="#E2D8C6"/><path d="M146 380 Q200 392 254 380" fill="none" stroke="#1E3A2B" stroke-width="2.5"/>';
  } else {
    s+='<ellipse cx="200" cy="462" rx="70" ry="10" fill="#1E3A2B" opacity=".12"/>';
    s+='<path d="M86 168 L314 168 L232 400 L168 400 Z" fill="#B8956A"/>';
    s+=verdes(200,250,9,170*sc,150,R);
    s+=flores(200,178,100*sc,76*sc,[10,16,22][sz-1],31*sc,P,R);
    var st="",k2;for(k2=0;k2<9;k2++){var x=188+k2*3;st+='<path d="M'+x+' 400 L'+f2(x-12+k2*3)+' 468" stroke="'+VERDES[k2%4]+'" stroke-width="3" stroke-linecap="round"/>';}
    s+=st;
    s+='<path d="M108 262 Q200 296 292 262 L234 404 L166 404 Z" fill="#C9A77C"/><path d="M108 262 Q200 296 292 262" fill="none" stroke="#B8956A" stroke-width="2"/><path d="M150 300 L184 402 M250 300 L216 402" stroke="#B8956A" stroke-width="1.4" opacity=".7"/>';
    s+='<g transform="translate(200 402)"><ellipse cx="-20" cy="0" rx="22" ry="8" fill="none" stroke="#E8D7B0" stroke-width="3" transform="rotate(-18)"/><ellipse cx="20" cy="0" rx="22" ry="8" fill="none" stroke="#E8D7B0" stroke-width="3" transform="rotate(18)"/><path d="M-4 2 L-16 34 M4 2 L18 32 M0 2 L2 38" stroke="#E8D7B0" stroke-width="2.4" stroke-linecap="round"/><circle r="5" fill="#E8D7B0"/></g>';
    s+=sello(200,338,22);
  }
  if(o.f!=="planta") s+=tarjeta(o.tarjeta);
  return '<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+s+'</svg>';
}
function pinta(el,o){el.innerHTML=dibuja(o);}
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
  ["o","f","t","s"].forEach(function(k){var v=q.get(k);if(v){var i=enc.querySelector('input[name="'+k+'"][value="'+v+'"]');if(i)i.checked=true;}});
  var dIn=enc.querySelector("[name=dia]"),fr=enc.querySelector("[name=franja]"),av=$("[data-dia-av]");
  var iso=function(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
  var t0=new Date();dIn.min=iso(t0);var mx=new Date();mx.setDate(mx.getDate()+90);dIn.max=iso(mx);
  var lab=function(n){var l=enc.querySelector('input[name="'+n+'"]:checked');return l?l.parentElement.querySelector("span").textContent:"";};
  var seed=11;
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
    var o={f:enc.querySelector("[name=f]:checked").value,t:enc.querySelector("[name=t]:checked").value,s:enc.querySelector("[name=s]:checked").value,tarjeta:enc.querySelector("[name=tarjeta]").value.trim(),seed:seed};
    if(redraw!==false)pinta(live,o);
    var frv=fr.value?fr.options[fr.selectedIndex].text:"";
    var rows=[["Para",lab("o")],["Formato",lab("f")+" · "+lab("s").toLowerCase()],["Tonos",lab("t")],["Recogida",dIn.value?fechaTxt(dIn.value)+(frv?", "+frv.split(" (")[0].toLowerCase():""):"Sin elegir"]];
    res.innerHTML=rows.map(function(r){return"<dt>"+r[0]+"</dt><dd>"+r[1]+"</dd>";}).join("");
  };
  enc.addEventListener("change",function(e){if(e.target.name==="dia")franjas();if(["f","t","s"].indexOf(e.target.name)>-1)seed++;resumen(e.target.name!=="dia"&&e.target.name!=="franja"&&e.target.name!=="nombre"&&e.target.name!=="tel"&&e.target.name!=="nota");});
  var tt;enc.querySelector("[name=tarjeta]").addEventListener("input",function(){clearTimeout(tt);tt=setTimeout(function(){resumen();},350);});
  franjas();resumen();
  var dlg=$("[data-ok]");
  $("[data-ok-x]").addEventListener("click",function(){dlg.close();});
  btn.addEventListener("click",function(){
    err.textContent="";
    var nom=enc.querySelector("[name=nombre]").value.trim();
    if(!dIn.value||!fr.value){err.textContent="Elige el día y la hora a la que pasarás a recogerlo.";dIn.scrollIntoView({behavior:"smooth",block:"center"});return;}
    if(!nom){err.textContent="Escribe tu nombre para que sepan de quién es el encargo.";enc.querySelector("[name=nombre]").focus();return;}
    var c="AT-"+String(Date.now()).slice(-5),tj=enc.querySelector("[name=tarjeta]").value.trim(),tel=enc.querySelector("[name=tel]").value.trim(),nota=enc.querySelector("[name=nota]").value.trim();
    var frv=fr.options[fr.selectedIndex].text;
    var msg="Hola, quiero hacer un encargo desde la web ("+c+"):\n"+
      "• Para: "+lab("o")+"\n• Formato: "+lab("f")+", "+lab("s").toLowerCase()+"\n• Tonos: "+lab("t")+
      (tj?"\n• Tarjeta: \""+tj+"\"":"")+(nota?"\n• Nota: "+nota:"")+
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

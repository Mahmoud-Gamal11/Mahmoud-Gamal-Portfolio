(function(){
  var cfg=window.SITE_CONFIG,T=window.I18N,lang=(location.search.match(/lang=(ar|en)/)||[])[1]||localStorage.getItem("lang")||"en";
  var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var log=$("#chatLog"),chips=$("#chips");
  function contact(){
    var t=T[lang],h="";
    if(cfg.email)h+='<a href="mailto:'+cfg.email+'"><small>'+t.c_email+'</small><b>'+cfg.email+'</b></a>';
    if(cfg.phone)h+='<a href="tel:'+cfg.phone+'"><small>'+t.c_phone+'</small><b>'+cfg.phone+'</b></a>';
    if(cfg.github)h+='<a href="'+cfg.github+'" target="_blank" rel="noopener"><small>'+t.c_gh+'</small><b>Mahmoud-Gamal11</b></a>';
    if(cfg.linkedin)h+='<a href="'+cfg.linkedin+'" target="_blank" rel="noopener"><small>'+t.c_li+'</small><b>LinkedIn</b></a>';
    $("#contactLinks").innerHTML=h;
  }
  function chipsRender(){
    chips.innerHTML="";
    T[lang].q.forEach(function(p,i){var b=document.createElement("button");b.className="chip";b.type="button";b.textContent=p[0];b.onclick=function(){ask(i)};chips.appendChild(b)});
  }
  function add(cls,html){var d=document.createElement("div");d.className="msg "+cls;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
  function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML}
  var busy=false;
  function ask(i){
    if(busy)return;busy=true;var p=T[lang].q[i];
    add("u",esc(p[0]));
    var t=add("a",'<span class="typing"><i></i><i></i><i></i></span>');
    setTimeout(function(){t.innerHTML=p[1];log.scrollTop=log.scrollHeight;busy=false},650);
  }
  function apply(){
    var t=T[lang];
    document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
    $$("[data-i18n]").forEach(function(e){var k=e.getAttribute("data-i18n");if(t[k]!==undefined)e.textContent=t[k]});
    $("#langBtn").textContent=lang==="ar"?"EN":"AR";
    contact();chipsRender();log.innerHTML="";
    add("a",lang==="ar"?"أهلاً، أنا نسخة محمود المكتوبة. اختار سؤال وأرد عليك.":"Hi, I'm Mahmoud's scripted profile. Pick a question and I'll answer.");
    if(!cfg.cv)$("#cvLink").style.display="none";
    positionPacket();
  }
  $("#langBtn").onclick=function(){lang=lang==="en"?"ar":"en";localStorage.setItem("lang",lang);apply()};
  $("#yr").textContent=new Date().getFullYear();

  // lifecycle rail
  var life=$("#life"),fill=$("#railFill"),packet=$("#packet"),layers=$$(".layer");
  function positionPacket(){
    var r=life.getBoundingClientRect(),vh=window.innerHeight;
    var y=Math.min(Math.max(vh*0.45-r.top,0),r.height-18);
    fill.style.height=y+"px";packet.style.top=y+"px";
    layers.forEach(function(l){var b=l.getBoundingClientRect();l.classList.toggle("on",b.top<vh*0.7&&b.bottom>vh*0.2)});
  }
  window.addEventListener("scroll",positionPacket,{passive:true});window.addEventListener("resize",positionPacket);
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
  $$(".sec-head,.box,.timeline li,.contact-links").forEach(function(e){e.classList.add("reveal");io.observe(e)});
  setTimeout(function(){$$(".reveal").forEach(function(e){e.classList.add("in")})},2500);
  apply();
})();

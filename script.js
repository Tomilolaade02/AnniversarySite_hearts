/* Happy 2nd Anniversary - countdown, reveal and quiz. Change the unlock date and quiz answers here. */
(function(){
  var target=new Date(2026,11,22,0,0,0).getTime();
  var $=function(i){return document.getElementById(i)};
  function pad(n){return n<10?"0"+n:""+n}
  var shown=false;
  function show(){shown=true;$("lock").hidden=true;$("site").hidden=false;window.scrollTo(0,0)}
  function tick(){
    if(shown)return;
    if(Date.now()>=target||location.hash==="#preview"){show();return}
    var diff=target-Date.now();
    $("d").textContent=Math.floor(diff/864e5);
    $("h").textContent=pad(Math.floor(diff%864e5/36e5));
    $("m").textContent=pad(Math.floor(diff%36e5/6e4));
    $("s").textContent=pad(Math.floor(diff%6e4/1e3));
  }
  tick();setInterval(tick,1000);
  window.addEventListener("hashchange",tick);
  $("open").addEventListener("click",function(){
    var r=$("reveal");r.hidden=false;this.hidden=true;r.scrollIntoView({behavior:"smooth"});
  });

  var Q=[
    {q:"Where did we first meet?",o:["At the market","On our way to church","At school","At a wedding"],a:1},
    {q:"What is our favourite trip so far?",o:["Ibadan","Olumo Rock","Ikorodu","Lekki"],a:1},
    {q:"What do I call you?",o:["Nkem","Princess","Oliver","Faithful"],a:0},
    {q:"Which song is ours?",o:["Rising Sun","Dance with me","Angel","Sunrise"],a:2},
    {q:"Where's our favorite place?",o:["Cilantro","Ikoko","Fioral Garden","12 Inch"],a:3}  
  ];
  var i=0,score=0,box=$("quiz");
  function render(){
    if(i>=Q.length){
      box.innerHTML='<div class="res"><b>'+score+' / '+Q.length+'</b><p>'+(score===Q.length?"You really know us. I love you ♥":"Close! Our story is still being written ♥")+'</p><button class="btn" type="button" id="again">Play again</button></div>';
      $("again").onclick=function(){i=0;score=0;render()};return;
    }
    var q=Q[i];
    box.innerHTML='<div class="prog">Question '+(i+1)+' of '+Q.length+'</div><p class="q">'+q.q+'</p><div class="opts"></div>';
    var wrap=box.querySelector(".opts");
    q.o.forEach(function(t,k){
      var b=document.createElement("button");b.type="button";b.className="opt";b.textContent=t;
      b.onclick=function(){
        var all=wrap.querySelectorAll(".opt");
        all.forEach(function(x){x.disabled=true});
        all[q.a].classList.add("ok");
        if(k===q.a){score++}else{b.classList.add("no")}
        setTimeout(function(){i++;render()},1100);
      };
      wrap.appendChild(b);
    });
  }
  render();
})();

/* Top navigation: smooth scroll to each section and highlight the current one */
(function(){
  var links=document.querySelectorAll(".nav a");
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  links.forEach(function(a){
    a.addEventListener("click",function(e){
      e.preventDefault();
      var t=document.querySelector(a.getAttribute("href"));
      if(t)t.scrollIntoView({behavior:reduce?"auto":"smooth"});
    });
  });
  if(!("IntersectionObserver" in window))return;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(en.isIntersecting){
        links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+en.target.id)});
      }
    });
  },{rootMargin:"-45% 0px -50% 0px"});
  ["about","memories","journey"].forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el)});
})();

/* ===== Floating hearts ===== */
(function(){
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var EMOJI=["💗","💕","💖","🤍","❤️","♥"];   /* change these to any emoji you like */
  var EVERY_MS=900;                           /* smaller number = more hearts */
  var MAX_ON_SCREEN=14;
  var box=document.createElement("div");
  box.className="hearts";box.setAttribute("aria-hidden","true");
  document.body.appendChild(box);
  function spawn(){
    if(document.hidden||box.childNodes.length>MAX_ON_SCREEN)return;
    var h=document.createElement("span");h.className="heart";
    h.textContent=EMOJI[Math.floor(Math.random()*EMOJI.length)];
    var dur=7+Math.random()*7;
    h.style.left=Math.random()*100+"%";
    h.style.fontSize=(14+Math.random()*18)+"px";
    h.style.animationDuration=dur+"s";
    h.style.setProperty("--dx",(Math.random()*80-40)+"px");
    box.appendChild(h);
    setTimeout(function(){h.remove()},dur*1000+200);
  }
  setInterval(spawn,EVERY_MS);
})();

/* ===== Fade sections in as you scroll ===== */
(function(){
  if(!("IntersectionObserver" in window))return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  document.documentElement.classList.add("js");
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}});
  },{threshold:0.12});
  document.querySelectorAll("section[id]").forEach(function(s){io.observe(s)});
})();

(function(){
  var root=document.documentElement;
  try{var t=localStorage.getItem("theme");if(t)root.setAttribute("data-theme",t)}catch(e){}
  document.getElementById("theme").addEventListener("click",function(){
    var dark=root.getAttribute("data-theme")==="dark"||(!root.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme: dark)").matches);
    var n=dark?"light":"dark";root.setAttribute("data-theme",n);
    try{localStorage.setItem("theme",n)}catch(e){}
  });
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
  var words=["Smooth UI Builder","PHP & Laravel Developer","Real-Time App Maker"],i=0,w=document.getElementById("word");
  setInterval(function(){
    w.style.opacity=0;w.style.transform="translateY(8px)";
    setTimeout(function(){i=(i+1)%words.length;w.textContent=words[i];w.style.opacity=1;w.style.transform="none"},350);
  },2600);
  var bar=document.getElementById("bar"),top2=document.getElementById("top2");
  addEventListener("scroll",function(){var h=root.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+"%";top2.classList.toggle("show",scrollY>600)},{passive:true});
  top2.onclick=function(){scrollTo({top:0,behavior:"smooth"})};
  var tr=document.querySelector(".track");tr.innerHTML+=tr.innerHTML;
  
  if(matchMedia("(hover:hover) and (pointer:fine)").matches){
    
    document.querySelectorAll(".card").forEach(function(c){
      c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty("--mx",x+"px");c.style.setProperty("--my",y+"px");
        if(c.classList.contains("proj")&&c.classList.contains("in"))c.style.transform="perspective(700px) rotateX("+((y/r.height-.5)*-7)+"deg) rotateY("+((x/r.width-.5)*7)+"deg) translateY(-6px)"});
      c.addEventListener("mouseleave",function(){c.style.transform=""})})}
  var lk=document.querySelector(".links");
  document.getElementById("burger").onclick=function(){lk.classList.toggle("open")};
  lk.addEventListener("click",function(e){if(e.target.tagName==="A")lk.classList.remove("open")});
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){document.querySelectorAll(".links a").forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-45% 0px -50% 0px"});
  document.querySelectorAll("section[id]").forEach(function(s){so.observe(s)});
  document.querySelectorAll(".fb").forEach(function(b){b.onclick=function(){document.querySelectorAll(".fb").forEach(function(x){x.classList.remove("on")});b.classList.add("on");var c=b.dataset.f;document.querySelectorAll(".proj[data-cat]").forEach(function(p){p.classList.toggle("hide",c!=="all"&&p.dataset.cat.split(" ").indexOf(c)<0)})}});
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,n=+el.dataset.count,box=el.parentNode,t0=performance.now()+350;(function f(t){var p=Math.max(0,Math.min((t-t0)/1000,1)),k=1-Math.pow(1-p,3);el.textContent=Math.round(n*k);box.style.setProperty("--p",k);if(p<1)requestAnimationFrame(f)})(t0);co.unobserve(el)})},{threshold:.2});
  document.querySelectorAll("[data-count]").forEach(function(el){co.observe(el)});
  var bo=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var b=e.target,tg=parseInt(b.querySelector("i").style.getPropertyValue("--w")),s=b.querySelector("span"),t0=performance.now()+300;(function f(t){var p=Math.max(0,Math.min((t-t0)/1400,1)),v=tg*(1-Math.pow(1-p,3));b.style.setProperty("--v",v);s.textContent=Math.round(v)+"%";if(p<1)requestAnimationFrame(f)})(t0);bo.unobserve(b)})},{threshold:.5});
  document.querySelectorAll(".bar").forEach(function(b){b.querySelector("span").textContent="0%";bo.observe(b)});
  document.getElementById("cf").addEventListener("submit",function(e){e.preventDefault();var f=e.target,t="Hi Fahad, I’m "+f.n.value+" ("+f.e.value+").\n"+f.m.value;var a=document.createElement("a");a.href="https://wa.me/8801936139868?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener";a.click()});
})();
  var cp=document.getElementById("copy-email");
  if(cp){cp.addEventListener("click",function(){var em=document.getElementById("email-text").textContent.trim();navigator.clipboard.writeText(em).then(function(){cp.textContent="Copied! ✓";setTimeout(function(){cp.textContent="Copy Email"},2000)})})}

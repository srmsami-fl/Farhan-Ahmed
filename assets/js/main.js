/*
  Farhan Ahmed | Digital Marketer & Web Designer Portfolio
  Designed & Developed by: [YOUR NAME] | Brand: [YOUR BRAND NAME]
  Copyright (c) 2026 [YOUR BRAND NAME]. All rights reserved.
*/
document.addEventListener("DOMContentLoaded",function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)};
$("#yr").textContent=new Date().getFullYear();
var nav=$("#nav"),top=$("#top");
window.addEventListener("scroll",function(){nav.classList.toggle("sc",scrollY>20);top.classList.toggle("show",scrollY>500)},{passive:true});
top.onclick=function(){scrollTo({top:0})};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;
 if(t.dataset.count){var n=+t.dataset.count,c=0,st=Math.max(1,Math.ceil(n/50));var iv=setInterval(function(){c=Math.min(n,c+st);t.textContent=c;if(c>=n)clearInterval(iv)},30)}
 if(t.dataset.w)t.style.width=t.dataset.w+"%";io.unobserve(t)})},{threshold:.4});
$$("[data-count],[data-w]").forEach(function(e){io.observe(e)});
$$(".filters button").forEach(function(b){b.onclick=function(){$$(".filters button").forEach(function(x){x.classList.remove("active")});b.classList.add("active");
 $$(".proj").forEach(function(p){p.style.display=(b.dataset.f==="all"||p.dataset.cat===b.dataset.f)?"":"none"})}});
var f=$("#cf");
if(f)f.addEventListener("submit",function(e){e.preventDefault();var ok=true;
 ["name","email","service","msg"].forEach(function(i){var el=$("#"+i),bad=!el.value.trim()||(i==="email"&&!/^\S+@\S+\.\S+$/.test(el.value));el.classList.toggle("bad",bad);if(bad)ok=false});
 var m=$("#fm");if(!ok){m.textContent="Please fill in the highlighted fields.";m.style.color="#dc3545";return}
 var v=function(i){return $("#"+i).value.trim()||"-"};
 var t="Hello Farhan, I would like to book an appointment.\n\nName: "+v("name")+"\nEmail: "+v("email")+"\nPhone: "+v("phone")+"\nService: "+v("service")+"\nDate: "+v("date")+"\nTime: "+v("time")+"\nDetails: "+v("msg");
 window.open("https://wa.me/8801844690828?text="+encodeURIComponent(t),"_blank","noopener");
 m.textContent="Opening WhatsApp. Press send to confirm your appointment request.";m.style.color="#0a8a7d";f.reset()});
});

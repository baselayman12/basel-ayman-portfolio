document.documentElement.classList.add("js");
const b=document.getElementById("bg"),n=document.getElementById("nav");
const setMenu=o=>{n.classList.toggle("open",o);document.body.classList.toggle("menu-open",o);b.textContent=o?"CLOSE":"MENU";b.setAttribute("aria-expanded",o)};
b.onclick=()=>setMenu(!n.classList.contains("open"));
n.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
matchMedia("(min-width:861px)").addEventListener("change",e=>{if(e.matches)setMenu(false)});
window.__rvInit=1;const els=document.querySelectorAll(".rv");
if(location.hash==="#static"){els.forEach(e=>e.classList.add("in"))}else{
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.08});els.forEach(e=>io.observe(e));}

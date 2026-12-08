document.documentElement.classList.add("js");
const b=document.getElementById("bg"),n=document.getElementById("nav");
b.onclick=()=>{const o=n.classList.toggle("open");b.textContent=o?"CLOSE":"MENU";b.setAttribute("aria-expanded",o)};
const els=document.querySelectorAll(".rv");
if(location.hash==="#static"){els.forEach(e=>e.classList.add("in"))}else{
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.08});els.forEach(e=>io.observe(e));}

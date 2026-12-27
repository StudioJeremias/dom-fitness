(()=>{
// WhatsApp do Google, igual ao da bio do Instagram. Vazio = os botões levam ao Instagram.
const ZAP="5534997374345",IG="https://www.instagram.com/domfitness1622/";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches;

const zap=(el,msg)=>{el.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`:IG;el.target="_blank";el.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,a.dataset.msg));
$("[data-ano]").textContent=new Date().getFullYear();

/* abertura da logo: uma vez ao carregar; tocar na logo repete. Depois, as anilhas pulsam e o anel balança */
const bt=$(".topo__logo"),lg=$(".topo .logo");
const fim=()=>{bt.classList.remove("entra");lg.classList.add("vivo")};
let tA;if(PARADO)fim();else tA=setTimeout(fim,3100);
bt.addEventListener("click",()=>{if(PARADO)return;clearTimeout(tA);lg.classList.remove("vivo");bt.classList.remove("entra");void bt.offsetWidth;bt.classList.add("entra");tA=setTimeout(fim,3100)});

/* barra: logo pequena depois da logo grande; menu do celular */
const nav=$(".nav"),ham=$(".ham"),menu=$("#menu");
const passouLogo=()=>nav.classList.toggle("cheia",lg.getBoundingClientRect().bottom<72||!menu.hidden);
addEventListener("scroll",passouLogo,{passive:true});passouLogo();
const abre=v=>{menu.hidden=!v;ham.setAttribute("aria-expanded",v);ham.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";passouLogo()};
ham.addEventListener("click",()=>abre(menu.hidden));
$$("a",menu).forEach(a=>a.addEventListener("click",()=>abre(false)));
addEventListener("keydown",e=>{if(e.key=="Escape"&&!menu.hidden){abre(false);ham.focus()}});

/* entradas: cada seção uma vez só */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v]").forEach(el=>PARADO?el.classList.add("v"):io.observe(el));

/* hora de Patos de Minas. ?quando=2027-01-10T03:10 simula outra hora */
const NOMES=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
function agora(){const q=new URLSearchParams(location.search).get("quando");
 if(q){const[d,t="12:00"]=q.split("T"),[Y,M,Dd]=d.split("-").map(Number),[h,m]=t.split(":").map(Number);return{dia:new Date(Date.UTC(Y,M-1,Dd)).getUTCDay(),h,m}}
 const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 return{dia:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h:+p.hour,m:+p.minute}}
const hm=(h,m)=>!h&&!m?"meia-noite":h+"h"+(m?String(m).padStart(2,"0"):"");
const turno=h=>h<5?"de madrugada":h<12?"de manhã":h<18?"à tarde":"à noite";
function status(){const{dia,h,m}=agora(),N=NOMES[dia];
 $("[data-status]").innerHTML=`<span class="bola" aria-hidden="true"></span>Aberta <small>${N[0].toUpperCase()+N.slice(1)}${dia&&dia<6?"-feira":""}, ${hm(h,m)}${!h&&!m?"":" "+turno(h)}. Abre 24 horas, todos os dias.</small>`;
 $$(".dia").forEach(r=>{const hoje=+r.dataset.d==dia;r.classList.toggle("hoje",hoje);const t=$(".dia__t",r),b=$("b",t);if(b)b.remove();if(hoje)t.insertAdjacentHTML("beforeend",`<b style="left:${((h+m/60)/24*100).toFixed(2)}%" title="agora"></b>`)});
 return{dia,h}}
const AG=status();setInterval(status,60000);

})();

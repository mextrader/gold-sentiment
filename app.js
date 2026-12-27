const factorNames = [
  ["Dólar estadounidense (DXY)","Fortaleza o debilidad del dólar"],
  ["Rendimientos reales","Bonos del Tesoro y tasas reales"],
  ["Expectativas de la Reserva Federal","Decisiones, discursos y expectativas"],
  ["Inflación","CPI, PCE y expectativas inflacionarias"],
  ["Riesgo geopolítico","Conflictos y tensiones internacionales"],
  ["Bancos centrales","Compras y ventas de reservas de oro"],
  ["Flujos de ETF de oro","Entradas y salidas de capital"],
  ["Posicionamiento COT","Posiciones reportadas por la CFTC"],
  ["Aversión al riesgo","Acciones, volatilidad y refugios"],
  ["Liquidez y condiciones financieras","Liquidez, crédito y estrés financiero"]
];
const list=document.getElementById("factor-list");
factorNames.forEach((f,i)=>{
  const el=document.createElement("article");
  el.className="card factor";
  el.innerHTML=`<div><b>${i+1}. ${f[0]}</b><small>${f[1]}</small></div><span class="pending">SIN DATOS</span>`;
  list.appendChild(el);
});
function show(view){
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===view));
  document.querySelectorAll(".nav").forEach(n=>n.classList.toggle("active",n.dataset.view===view));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-view]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();show(el.dataset.view)}));
document.getElementById("analyze").addEventListener("click",()=>{
  document.getElementById("message").textContent="La interfaz está lista; falta conectar el servidor y las fuentes de datos. No se generó ningún sesgo.";
});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}

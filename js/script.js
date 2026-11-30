// Apna WhatsApp number yahan likhein (country code ke saath, + ke baghair)
const WHATSAPP = "923000000000";

const products = [
  {img:"abya_1.jpg",name:"Heart Abaya",price:6500,cat:"Embroidered",desc:"Powder blue abaya, aasteenon par kaale dil aur safed piping."},
  {img:"abya_2.jpg",name:"Butterfly Abaya",price:5200,cat:"Roz marra",desc:"Khula, halka phulka grey abaya, aaramdeh batwing aasteenon ke saath."},
  {img:"abya_3.jpg",name:"Daisy Abaya",price:7200,cat:"Embroidered",desc:"Emerald green abaya, aasteenon par chhote safed daisy ki kadhai."},
  {img:"abya_4.jpg",name:"Bow Abaya",price:6800,cat:"Embroidered",desc:"Kaala open front abaya, safed bow design aur piping ke saath."},
  {img:"abya_5.jpg",name:"Mocha A-line Abaya",price:5800,cat:"Roz marra",desc:"Saada A-line cut, gathered aasteenen aur tie cuffs."},
  {img:"abya_6.jpg",name:"Pearl Abaya",price:8500,cat:"Eid aur Parties",desc:"Kaala abaya, yoke aur bell aasteenon par moti ka kaam."},
  {img:"abya_7.jpg",name:"Shimmer Open Abaya",price:9200,cat:"Eid aur Parties",desc:"Sky blue chamakdar open abaya, puff aasteenen."},
  {img:"abya_8.jpg",name:"Cape Butterfly Abaya",price:8800,cat:"Eid aur Parties",desc:"Slate grey flowy cape style, sitaron wali detailing ke saath."},
  {img:"abya_9.jpg",name:"Navy Cuff Abaya",price:6400,cat:"Embroidered",desc:"Navy blue abaya, aasteenon par nafees kadhai."},
  {img:"abya_10.jpg",name:"Paisley Abaya",price:9800,cat:"Eid aur Parties",desc:"Royal blue paisley print open abaya, khoobsurat borders ke saath."}
];

const $ = id => document.getElementById(id);
const grid = $("grid"), filters = $("filters"), modal = $("modal");
const cats = ["Sab", ...new Set(products.map(p => p.cat))];
const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const fmt = n => "Rs. " + n.toLocaleString("en-PK");

function render(cat){
  grid.innerHTML = "";
  products.filter(p => cat === "Sab" || p.cat === cat).forEach(p => {
    const b = document.createElement("button");
    b.className = "card";
    b.innerHTML = `<div class="ph"><img src="../images/${p.img}" alt="${p.name}" loading="lazy"></div><h3>${p.name}</h3><span>${fmt(p.price)}</span>`;
    b.onclick = () => openModal(p);
    grid.appendChild(b);
  });
  [...filters.children].forEach(f => f.classList.toggle("on", f.textContent === cat));
}

cats.forEach(c => {
  const b = document.createElement("button");
  b.textContent = c;
  b.onclick = () => render(c);
  filters.appendChild(b);
});

function openModal(p){
  $("mImg").src = "../images/" + p.img;
  $("mImg").alt = p.name;
  $("mName").textContent = p.name;
  $("mPrice").textContent = fmt(p.price);
  $("mDesc").textContent = p.desc;
  $("mOrder").href = wa(`Assalam o Alaikum, mujhe Kainat Aina ka "${p.name}" order karna hai.`);
  modal.hidden = false;
  $("close").focus();
}
const closeModal = () => modal.hidden = true;
$("close").onclick = closeModal;
modal.onclick = e => { if (e.target === modal) closeModal(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

$("waMain").href = wa("Assalam o Alaikum, mujhe Kainat Aina ki abayas ke bare mein maloomat chahiye.");
$("yr").textContent = new Date().getFullYear();
render("Sab");

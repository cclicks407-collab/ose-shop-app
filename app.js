const WHATSAPP_NUMBER = "919023886072";

// પ્રોડક્ટ ઉમેરવા/બદલવા માટે નીચેની યાદી edit કરો.
// image માં ફોટાનો path લખો, જેમ કે: "images/hdmi-cable.jpg"
const products = [
  {id:1,name:"DEVAJI HDMI Cable",category:"HDMI અને કેબલ",image:"",description:"4K HD | 1.5m, 3m, 5m, 10m અને અન્ય લંબાઈ"},
  {id:2,name:"MAXICOM CAT6 Cable",category:"HDMI અને કેબલ",image:"",description:"1.5m થી 50m સુધીની લંબાઈ ઉપલબ્ધ"},
  {id:3,name:"USB Male/Female Wire",category:"HDMI અને કેબલ",image:"",description:"MAXICOM | 1.5 મીટર"},
  {id:4,name:"3RCA AV Cable",category:"HDMI અને કેબલ",image:"",description:"Imported | 1.5 મીટર"},
  {id:5,name:"SAMCON Bluetooth Speaker",category:"સ્પીકર અને ઓડિયો",image:"",description:"Model I-50"},
  {id:6,name:"DEVAJI Voice Amplifier",category:"સ્પીકર અને ઓડિયો",image:"",description:"1500mAh બેટરી"},
  {id:7,name:"DEVAJI D575 Microphone",category:"સ્પીકર અને ઓડિયો",image:"",description:"મેટલ બોડી | પ્રીમિયમ બોક્સ"},
  {id:8,name:"KENTO-G Lavalier Mic",category:"સ્પીકર અને ઓડિયો",image:"",description:"Lavalier માઇક્રોફોન"},
  {id:9,name:"VIPOW AA Cell",category:"બેટરી",image:"",description:"2500mAh"},
  {id:10,name:"VIPOW AAA Cell",category:"બેટરી",image:"",description:"1100mAh"},
  {id:11,name:"18650 Lithium Ion Battery",category:"બેટરી",image:"",description:"4200mAh | 3.7V"},
  {id:12,name:"DEVAJI Heat Gun",category:"ટૂલ્સ અને સાધનો",image:"",description:"ઇલેક્ટ્રોનિક્સ કામ માટે"},
  {id:13,name:"Cordless Screwdriver",category:"ટૂલ્સ અને સાધનો",image:"",description:"Multiple bits સાથે"},
  {id:14,name:"Crimping Tool",category:"ટૂલ્સ અને સાધનો",image:"",description:"High quality"},
  {id:15,name:"Imported Wire Cutter & Stripper",category:"ટૂલ્સ અને સાધનો",image:"",description:"Heavy duty"},
  {id:16,name:"SAMCON 60W Soldering Iron",category:"ટૂલ્સ અને સાધનો",image:"",description:"60 Watt"},
  {id:17,name:"4+4 Power Strip",category:"પાવર અને એક્સેસરીઝ",image:"",description:"Pure copper | 5 યાર્ડ વાયર | Earthing"},
  {id:18,name:"HDMI to VGA Converter",category:"કન્વર્ટર",image:"",description:"અન્ય કન્વર્ટર પણ ઉપલબ્ધ"}
];

const icons = {"HDMI અને કેબલ":"⌁","સ્પીકર અને ઓડિયો":"♫","બેટરી":"▰","ટૂલ્સ અને સાધનો":"⚙","પાવર અને એક્સેસરીઝ":"⏻","કન્વર્ટર":"⇄"};
let activeCategory = "બધી પ્રોડક્ટ";
const grid = document.getElementById("productGrid");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("searchInput");

function askPrice(product){
  const message = `નમસ્તે OM SADHNA ELECTRONICS,\nમને આ પ્રોડક્ટનો ભાવ અને વધુ માહિતી જોઈએ છે:\nપ્રોડક્ટ: ${product.name}\n${product.description || ""}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
}
function renderCategories(){
  const categories = ["બધી પ્રોડક્ટ",...new Set(products.map(p=>p.category))];
  categoryList.innerHTML = categories.map(c=>`<button class="category-btn ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
  categoryList.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{
    activeCategory=btn.dataset.category;renderCategories();renderProducts();
  }));
}
function renderProducts(){
  const term=searchInput.value.trim().toLowerCase();
  const filtered=products.filter(p=>(activeCategory==="બધી પ્રોડક્ટ"||p.category===activeCategory)&&`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(term));
  document.getElementById("resultCount").textContent=`${filtered.length} પ્રોડક્ટ`;
  if(!filtered.length){grid.innerHTML='<div class="empty">આ શોધ માટે કોઈ પ્રોડક્ટ મળી નથી.</div>';return;}
  grid.innerHTML=filtered.map(p=>`<article class="product-card">
    <div class="product-visual">${p.image?`<img src="${p.image}" alt="${p.name}" loading="lazy">`:`<div class="product-placeholder">${icons[p.category]||"◇"}</div><span class="photo-note">પ્રોડક્ટ ફોટો ઉમેરવાનો બાકી</span>`}</div>
    <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><button class="ask-btn" data-id="${p.id}">ભાવ જાણવા WhatsApp કરો ↗</button></div>
  </article>`).join("");
  grid.querySelectorAll(".ask-btn").forEach(btn=>btn.addEventListener("click",()=>askPrice(products.find(p=>p.id===Number(btn.dataset.id)))));
}
searchInput.addEventListener("input",renderProducts);
document.getElementById("year").textContent=new Date().getFullYear();
renderCategories();renderProducts();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}

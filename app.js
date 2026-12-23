
const WHATSAPP_NUMBER = "919023886072";

const products = [
  {id:1,name:"D-341B HDMI 5 MTR",category:"HDMI & Cables",image:"",description:"4K HD"},
  {id:2,name:"MAXICOM CAT6 Cable",category:"HDMI & Cables",image:"",description:"Lengths available from 1.5m to 50m"},
  {id:3,name:"USB Male/Female Wire",category:"HDMI & Cables",image:"",description:"MAXICOM | 1.5 Meter"},
  {id:4,name:"3RCA AV Cable",category:"HDMI & Cables",image:"",description:"Imported | 1.5 Meter"},
  {id:5,name:"SAMCON Bluetooth Speaker",category:"Speakers & Audio",image:"",description:"Model I-50"},
  {id:6,name:"DEVAJI Voice Amplifier",category:"Speakers & Audio",image:"",description:"1500mAh Battery"},
  {id:7,name:"DEVAJI D575 Microphone",category:"Speakers & Audio",image:"",description:"Metal Body | Premium Box"},
  {id:8,name:"KENTO-G Lavalier Mic",category:"Speakers & Audio",image:"",description:"Lavalier Microphone"},
  {id:9,name:"VIPOW AA Cell",category:"Batteries",image:"",description:"2500mAh"},
  {id:10,name:"VIPOW AAA Cell",category:"Batteries",image:"",description:"1100mAh"},
  {id:11,name:"18650 Lithium Ion Battery",category:"Batteries",image:"",description:"4200mAh | 3.7V"},
  {id:12,name:"DEVAJI Heat Gun",category:"Tools & Equipment",image:"",description:"For Electronics Work"},
  {id:13,name:"Cordless Screwdriver",category:"Tools & Equipment",image:"",description:"Multiple Bits Included"},
  {id:14,name:"Crimping Tool",category:"Tools & Equipment",image:"",description:"High Quality"},
  {id:15,name:"Imported Wire Cutter & Stripper",category:"Tools & Equipment",image:"",description:"Heavy Duty"},
  {id:16,name:"SAMCON 60W Soldering Iron",category:"Tools & Equipment",image:"",description:"60 Watt"},
  {id:17,name:"4+4 Power Strip",category:"Power & Accessories",image:"",description:"Pure Copper | 5 Yard Wire | Earthing"},
  {id:18,name:"HDMI to VGA Converter",category:"Converters",image:"",description:"Other Converters Also Available"} ,
  {
  id: 19,
  name: "DEVAJI HDMI Cable 10M",
  category: "HDMI AND CABLE ",
  image: "images/hdmi-10m.jpg"
},
  {
  id: 20,
  name: "6+6 Power Strip",
  category: "Power & Accessories",
},
    {
  id: 21,
  name: "HARWARD MEGA FLEXBOARD",
  category: "Power & Accessories",
},
    {
  id: 22,
  name: "HARWARD HD FLEXBOARD",
  category: "Power & Accessories",
},
    {
  id: 23,
  name: "JME 16 AMP POWERT STRIP",
  category: "Power & Accessories",
},
    {
  id: 24,
  name: "D-341 HDMI 1.5 MTR ",
  category: "HDMI AND CABLE",
},
    {
  id: 25,
  name: "D-341A HDMI 3 MTR ",
  category: " HDMI AND CABLE",
},
    {
  id: 26,
  name: " ",
  category: " ",
},
];

const icons = {
  "HDMI & Cables":"⌁",
  "Speakers & Audio":"♫",
  "Batteries":"▰",
  "Tools & Equipment":"⚙",
  "Power & Accessories":"⏻",
  "Converters":"⇄"
};

let activeCategory = "All Products";

const grid = document.getElementById("productGrid");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("searchInput");

function askPrice(product) {
  const message = `Hello OM SADHANA ELECTRONICS,\nI would like to know the price and more information about this product:\nProduct: ${product.name}\n${product.description || ""}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
}

function renderCategories() {
  const categories = ["All Products", ...new Set(products.map(p => p.category))];
  categoryList.innerHTML = categories.map(c =>
    `<button class="category-btn ${c === activeCategory ? "active" : ""}" data-category="${c}">${c}</button>`
  ).join("");

  categoryList.querySelectorAll("button").forEach(btn =>
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      renderCategories();
      renderProducts();
    })
  );
}

function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();

  const filtered = products.filter(p =>
    (activeCategory === "All Products" || p.category === activeCategory) &&
    `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(term)
  );

  document.getElementById("resultCount").textContent = `${filtered.length} Products`;

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty">No products found.</div>';
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-visual">
        ${p.image
          ? `<img src="${p.image}" alt="${p.name}" loading="lazy">`
          : `<div class="product-placeholder">${icons[p.category] || "◇"}</div><span class="photo-note">Product photo coming soon</span>`
        }
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <button class="ask-btn" data-id="${p.id}">Ask Price on WhatsApp ↗</button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".ask-btn").forEach(btn =>
    btn.addEventListener("click", () =>
      askPrice(products.find(p => p.id === Number(btn.dataset.id)))
    )
  );
}

searchInput.addEventListener("input", renderProducts);
document.getElementById("year").textContent = new Date().getFullYear();

renderCategories();
renderProducts();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () =>
    navigator.serviceWorker.register("./sw.js").catch(() => {})
  );
}

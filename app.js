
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
  {id:18,name:"HDMI to VGA Converter",category:"Converters",image:"",description:"Other Converters Also Available"},
  {id:19,name:"DEVAJI HDMI Cable 10M",category:"HDMI & Cables",image:"images/hdmi-10m.jpg",description:"10 Meter HDMI Cable"},
  {id:20,name:"6+6 Power Strip",category:"Power & Accessories",image:"",description:""},
  {id:21,name:"HARWARD MEGA FLEXBOARD",category:"Power & Accessories",image:"",description:""},
  {id:22,name:"HARWARD HD FLEXBOARD",category:"Power & Accessories",image:"",description:""},
  {id:23,name:"JME 16 AMP POWER STRIP",category:"Power & Accessories",image:"",description:""},
  {id:24,name:"D-341 HDMI 1.5 MTR",category:"HDMI & Cables",image:"",description:""},
  {id:25,name:"D-341A HDMI 3 MTR",category:"HDMI & Cables",image:"",description:""},
  {id:27,name:"ALPINE CAR DC 4440 AMPLIFIER",category:"Speakers & Audio",image:"",description:"Car DC Amplifier"},
  {id:28,name:"DSS VGA 1.5 MTR",category:"HDMI & Cables",image:"",description:"VGA Cable 1.5 Meter"},
  {id:29,name:"JME POWER STRIP 16AMP 4+1 (2 YARD)",category:"Power & Accessories",image:"",description:"16 Amp Power Strip"},
  {id:30,name:"SONY LED SMART (SMALL)",category:"Power & Accessories",image:"",description:"Small Smart LED"},
  {id:31,name:"SONY LED WITHOUT VOICE (NEW)",category:"Power & Accessories",image:"",description:"New LED Without Voice"},
  {id:32,name:"ALPINE HT SPEAKER",category:"Speakers & Audio",image:"",description:"Home Theatre Speaker"},
  {id:33,name:"CYCLE LIGHT & HORN",category:"Power & Accessories",image:"",description:"Cycle Light and Horn"},
  {id:34,name:"HARD DISK CABLE",category:"HDMI & Cables",image:"",description:"Hard Disk Cable"},
  {id:35,name:"LG VOICE (MAGIC) WITHOUT VOICE",category:"Power & Accessories",image:"",description:"LG Remote"},
  {id:36,name:"SAMCON SPEAKER MO-005 (5 INCH)",category:"Speakers & Audio",image:"",description:"5 Inch Speaker"},
  {id:37,name:"MAXICOM M-448 42 INCH MOVABLE",category:"Power & Accessories",image:"",description:"42 Inch Movable Stand"},
  {id:38,name:"SAMCON SPEAKER MO-004 (4 INCH)",category:"Speakers & Audio",image:"",description:"4 Inch Speaker"},
  {id:39,name:"TOSHIBA LED REMOTE",category:"Power & Accessories",image:"",description:"LED Remote"},
  {id:40,name:"SUNNYTON 4440 4 TONE (NEW)",category:"Speakers & Audio",image:"",description:"New 4 Tone Amplifier"},
  {id:41,name:"PROJECT SENSOR",category:"Power & Accessories",image:"",description:"Project Sensor"},
  {id:42,name:"MT-MS-18 MAGNETIC STRIP",category:"Power & Accessories",image:"",description:"Magnetic Strip"},
  {id:43,name:"OVAL ON-OFF ROCKER SWITCH LED",category:"Power & Accessories",image:"",description:"LED Rocker Switch"},
  {id:44,name:"ROTEX SPEAKER MO-1008 WITH WIRELESS MIC",category:"Speakers & Audio",image:"",description:"Speaker with Wireless Microphone"},
  {id:45,name:"VIOLENT FAN BLOWER",category:"Tools & Equipment",image:"",description:"Fan Blower"},
  {id:46,name:"MIST MAKER",category:"Power & Accessories",image:"",description:"Mist Maker"},
  {id:47,name:"HARVARD 7+1 POWER STRIP 2.5Y",category:"Power & Accessories",image:"",description:"7+1 Power Strip"},
  {id:48,name:"HARVARD 5+1 POWER STRIP 2.5Y",category:"Power & Accessories",image:"",description:"5+1 Power Strip"},
  {id:49,name:"D-473 TYPE C TO 2P38 METAL 1.5MTR",category:"HDMI & Cables",image:"",description:"Type C to 2P38 Metal Cable"},
  {id:50,name:"SPEAKON JOINTER",category:"Power & Accessories",image:"",description:"Speaker Connector"},
  {id:51,name:"SAMCON 3055 BOARD",category:"Speakers & Audio",image:"",description:"3055 Board"},
  {id:52,name:"SAMCON 4440 BOARD",category:"Speakers & Audio",image:"",description:"4440 Board"},
  {id:53,name:"NORM FUSE",category:"Power & Accessories",image:"",description:"Fuse"},
  {id:54,name:"SAMCON 8 INCH CUBE SPEAKER",category:"Speakers & Audio",image:"",description:"8 Inch Cube Speaker"},
  {id:55,name:"SAMCON 027 8 INCH DJ SPEAKER",category:"Speakers & Audio",image:"",description:"8 Inch DJ Speaker"},
  {id:56,name:"DSS 25W SOLDER IRON",category:"Tools & Equipment",image:"",description:"25 Watt Soldering Iron"},
  {id:57,name:"ROTEX 205 DOOR BELL DING DONG",category:"Power & Accessories",image:"",description:"Door Bell"},
  {id:58,name:"SIR TIGAR AMPLIFIER",category:"Speakers & Audio",image:"",description:"Amplifier"},
  {id:59,name:"SIR DHOOM AMPLIFIER",category:"Speakers & Audio",image:"",description:"Amplifier"},
  {id:60,name:"HARVARD MICROPHONE CABLE 19/40/80",category:"HDMI & Cables",image:"",description:"Microphone Cable"},
  {id:61,name:"BIG ROCKER LED WATERPROOF",category:"Power & Accessories",image:"",description:"Waterproof LED Rocker"},
  {id:62,name:"FOUNTAIN MOTOR",category:"Power & Accessories",image:"",description:"Fountain Motor"},
  {id:63,name:"AAVIR MIC MO-99V",category:"Speakers & Audio",image:"",description:"Microphone"},
  {id:64,name:"VIROCA 9W LED BULB",category:"Power & Accessories",image:"",description:"9 Watt LED Bulb"},
  {id:65,name:"D-40 2.5 YARDS THAAR (23/0040)",category:"HDMI & Cables",image:"",description:"2.5 Yard Wire"},
  {id:66,name:"SAMCON 023 8 INCH SPEAKER",category:"Speakers & Audio",image:"",description:"8 Inch Speaker"},
  {id:67,name:"24/20 SPEAKER WIRE",category:"HDMI & Cables",image:"",description:"Speaker Wire"},
  {id:68,name:"40/76 SPEAKER WIRE",category:"HDMI & Cables",image:"",description:"Speaker Wire"},
  {id:69,name:"ROTEX 811 2 PIN MAIN CORD",category:"Power & Accessories",image:"",description:"2 Pin Main Cord"},
  {id:70,name:"ROTEX 812 2 PIN MAIN CORD",category:"Power & Accessories",image:"",description:"2 Pin Main Cord"},
  {id:71,name:"AMPLIFIER PANEL WITH MIC MO-124",category:"Speakers & Audio",image:"",description:"Amplifier Panel with Mic"},
  {id:72,name:"MT T-HANDLE SOCKET WRENCH TSK7",category:"Tools & Equipment",image:"",description:"T Handle Socket Wrench"},
  {id:73,name:"D-624 60W IRON TEMPERATURE CONTROL",category:"Tools & Equipment",image:"",description:"60W Temperature Control"},
  {id:74,name:"ACER REMOTE WITHOUT VOICE",category:"Power & Accessories",image:"",description:"Acer Remote"},
  {id:75,name:"IMPORTED 42 INCH FIXED STAND",category:"Power & Accessories",image:"",description:"42 Inch Fixed Stand"},
  {id:76,name:"TENWOOD 306 TWEETER",category:"Speakers & Audio",image:"",description:"306 Tweeter"},
  {id:77,name:"INDUCTION IC HYT 321",category:"Power & Accessories",image:"",description:"Induction IC"},
  {id:78,name:"BLOWER CARBON",category:"Tools & Equipment",image:"",description:"Blower Carbon"},
  {id:79,name:"AAVIR MIC MO-PRO A1",category:"Speakers & Audio",image:"",description:"Microphone"},
  {id:80,name:"PROJECT SET SOLAR PANEL",category:"Power & Accessories",image:"",description:"Solar Panel Project Set"},
  {id:81,name:"PROJECT SET WATER PUMP",category:"Power & Accessories",image:"",description:"Water Pump Project Set"},
  {id:82,name:"SAMCON SP-60/61 4 INCH DOUBLE SPEAKER TOWER",category:"Speakers & Audio",image:"",description:"4 Inch Double Speaker Tower"},
  {id:83,name:"SAMCON CLASS-D AMPLIFIER",category:"Speakers & Audio",image:"",description:"Class D Amplifier"},
  {id:84,name:"HARVARD 7+7 POWER STRIP 2.5Y",category:"Power & Accessories",image:"",description:"7+7 Power Strip"},
  {id:85,name:"14500 3.7V AA DOUBLE",category:"Batteries",image:"",description:"3.7V Rechargeable Cell"},
  {id:86,name:"HARVARD 4+1 POWER STRIP 2.5Y",category:"Power & Accessories",image:"",description:"4+1 Power Strip"},
  {id:87,name:"FOCUSE 521 SCREW DRIVER",category:"Tools & Equipment",image:"",description:"Screw Driver"},
  {id:88,name:"FOCUSE 537 SCREW DRIVER",category:"Tools & Equipment",image:"",description:"Screw Driver"},
  {id:89,name:"SAMCON SPEAKER MO-019 4 INCH",category:"Speakers & Audio",image:"",description:"4 Inch Speaker"},
  {id:90,name:"SAMCON SPEAKER MO-002 3 INCH",category:"Speakers & Audio",image:"",description:"3 Inch Speaker"},
  {id:91,name:"SAMCON DC CUBE 10 INCH",category:"Speakers & Audio",image:"",description:"10 Inch Speaker"},
  {id:92,name:"SAMCON DC CUBE 8 INCH",category:"Speakers & Audio",image:"",description:"8 Inch Speaker"},
  {id:93,name:"SAMCON DC CUBE 4 INCH",category:"Speakers & Audio",image:"",description:"4 Inch Speaker"},
  {id:94,name:"SAMCON DC CUBE 6 INCH",category:"Speakers & Audio",image:"",description:"6 Inch Speaker"},
  {id:95,name:"78040 IC",category:"Power & Accessories",image:"",description:"Electronic IC"},
  {id:96,name:"JME 2 PIN 3 YARD MAIN CORD",category:"Power & Accessories",image:"",description:"3 Yard Main Cord"},
  {id:97,name:"HARVARD FLEX BOX MEGA SHORT",category:"Power & Accessories",image:"",description:"Mega Flex Box Short"},
  {id:98,name:"HARVARD FLEX BOX HD SHORT",category:"Power & Accessories",image:"",description:"Flex Box Short"},
  {id:99,name:"SPEAKON PIN PLUG",category:"Power & Accessories",image:"",description:"Speaker Connector"},
  {id:100,name:"HARVARD FLEX BOX HD LONG",category:"Power & Accessories",image:"",description:"Flex Box Long"},
  {id:101,name:"KIT",category:"Power & Accessories",image:"",description:"Electronic Kit"},
  {id:102,name:"HARVARD FLEX BOX MEGA LONG",category:"Power & Accessories",image:"",description:"Mega Flex Box Long"},
  {id:103,name:"JME COMPUTER CORD 2 YARD",category:"Power & Accessories",image:"",description:"Computer Power Cord"},
  {id:104,name:"P38 FEMALE TO 4 P38 FEMALE",category:"HDMI & Cables",image:"",description:"Audio Connector Cable"},
  {id:105,name:"ROTEX MO-MS-44 ORBIT BLUETOOTH SPEAKER",category:"Speakers & Audio",image:"",description:"Bluetooth Speaker"},
  {id:106,name:"SAMCON MAGIC BOX WITH MIC SOCKET",category:"Speakers & Audio",image:"",description:"Magic Box with Mic Socket"},
  {id:107,name:"SAMCON 12V 5 AMP PENCIL DRIVER",category:"Power & Accessories",image:"",description:"12V 5A Pencil Driver"},
  {id:108,name:"SAMCON 12V 2 AMP PENCIL DRIVER",category:"Power & Accessories",image:"",description:"12V 2A Pencil Driver"},
  {id:109,name:"ROTEX MEGAPHONE",category:"Speakers & Audio",image:"",description:"Megaphone"},
  {id:110,name:"M-114 DUAL VHF MIC",category:"Speakers & Audio",image:"",description:"Dual VHF Microphone"},
  {id:111,name:"SAMCON WIRELESS MIC WITH PCB MO-308",category:"Speakers & Audio",image:"",description:"Wireless Microphone"},
  {id:112,name:"TAP ROLL BIG",category:"Power & Accessories",image:"",description:"Big Tape Roll"},
  {id:113,name:"SAMCON 12 INCH SPEAKER 135M",category:"Speakers & Audio",image:"",description:"12 Inch Speaker"},
  {id:114,name:"INDUCTION COOKER UNIVERSAL BOARD",category:"Power & Accessories",image:"",description:"Universal Induction Board"},
  {id:115,name:"MAXICOM M-113 SINGLE VHF MIC",category:"Speakers & Audio",image:"",description:"Single VHF Microphone"},
  {id:116,name:"ALPINE CLASS-D TOWER MO-HACKER",category:"Speakers & Audio",image:"",description:"Class D Tower"},
  {id:117,name:"ALPINE DC TAP SMALL",category:"Power & Accessories",image:"",description:"Small DC Tap"},
  {id:118,name:"SAMCON WIRED MIC MO-822",category:"Speakers & Audio",image:"",description:"Wired Microphone"},
  {id:119,name:"JME 2 PIN 2 YARD MAIN CORD",category:"Power & Accessories",image:"",description:"2 Yard Main Cord"},
  {id:120,name:"ROTEX SET-BOX MPG-4 MO-2121",category:"Power & Accessories",image:"",description:"Set Top Box"},
  {id:121,name:"SANSUI LED REMOTE VOICE",category:"Power & Accessories",image:"",description:"Voice LED Remote"},
  {id:122,name:"SMR HEATING PLATE 2000W INFRA",category:"Power & Accessories",image:"",description:"2000W Infrared Heating Plate"},
  {id:123,name:"LED 3V 31 INCH 4K",category:"Power & Accessories",image:"",description:"31 Inch 4K LED"},
  {id:124,name:"LED 3V 23 INCH 4K UNI",category:"Power & Accessories",image:"",description:"23 Inch 4K LED"},
  {id:125,name:"GOLD O8E CA-188",category:"Power & Accessories",image:"",description:"Electronic Component"},
  {id:126,name:"GOLD 16E",category:"Power & Accessories",image:"",description:"Electronic Component"},
  {id:127,name:"MAXICOM M-639 HDMI 20M BOX",category:"HDMI & Cables",image:"",description:"20 Meter HDMI Cable"},
  {id:128,name:"5 INCH DC FAN",category:"Power & Accessories",image:"",description:"5 Inch DC Fan"},
  {id:129,name:"JME 3 PIN GRAY MAIN CORD",category:"Power & Accessories",image:"",description:"3 Pin Main Cord"},
  {id:130,name:"TATA PAIRING REMOTE LRIPL",category:"Power & Accessories",image:"",description:"Tata Pairing Remote"},
  {id:131,name:"PHILIPS HT REMOTE",category:"Power & Accessories",image:"",description:"Philips Home Theatre Remote"},
  {id:132,name:"JME IRON CORD 3 YARD",category:"Power & Accessories",image:"",description:"Iron Cord"},
  {id:133,name:"MECO CLAMP METER 27 AUTO BL",category:"Tools & Equipment",image:"",description:"Clamp Meter"},
  {id:134,name:"D-177 13.5V 1 AMP ADAPTOR CLIP",category:"Power & Accessories",image:"",description:"13.5V 1A Adaptor"},
  {id:135,name:"RE-PRO 12V 2 AMP ADAPTOR",category:"Power & Accessories",image:"",description:"12V 2A Adaptor"},
  {id:136,name:"K-36 CRYSTAL 65MTR BUNDLE",category:"HDMI & Cables",image:"",description:"65 Meter Crystal Wire Bundle"},
  {id:137,name:"VGA WIRE 30M",category:"HDMI & Cables",image:"",description:"30 Meter VGA Cable"},
  {id:138,name:"OXYPO 12V 2 AMP",category:"Power & Accessories",image:"",description:"12V 2A Adaptor"},
  {id:139,name:"DVM 12V 2 AMP DUAL PIN",category:"Power & Accessories",image:"",description:"12V 2A Dual Pin Adaptor"},
  {id:140,name:"CORDLESS DOOR BELL 220V",category:"Power & Accessories",image:"",description:"220V Door Bell"},
  {id:141,name:"DOLPHIN 10GM SOLDER WIRE",category:"Tools & Equipment",image:"",description:"10 Gram Solder Wire"},
  {id:142,name:"SUNNYTON USB SET-TOP BOX PVC MP4",category:"Power & Accessories",image:"",description:"USB Set Top Box"},
  {id:143,name:"AKSHA 5V 1 AMP AUTO CUT",category:"Power & Accessories",image:"",description:"5V 1A Auto Cut Adaptor"},
  {id:144,name:"AKSHA 5V 2 AMP AUTO CUT",category:"Power & Accessories",image:"",description:"5V 2A Auto Cut Adaptor"},
  {id:145,name:"MAXICOM M-638 HDMI 15M BOX",category:"HDMI & Cables",image:"",description:"15 Meter HDMI Cable"},
  {id:146,name:"MASTECH CLAMP METER M-266",category:"Tools & Equipment",image:"",description:"Clamp Meter"},
  {id:147,name:"MAXICOM M-314 3 PIN CONVERSION PLUG",category:"Power & Accessories",image:"",description:"3 Pin Conversion Plug"},
  {id:148,name:"M-57 HDMI 10MTR BOX",category:"HDMI & Cables",image:"",description:"10 Meter HDMI Cable"},
  {id:149,name:"4V 0.4 AMP BATTERY",category:"Batteries",image:"",description:"4V 0.4Ah Battery"},
  {id:150,name:"INFRARED GLASS SMR-111",category:"Power & Accessories",image:"",description:"Infrared Glass"},
  {id:151,name:"INDUCTION COOKER DC FAN BIG",category:"Power & Accessories",image:"",description:"Big DC Fan"},
  {id:152,name:"INDUCTION COOKER DC FAN SMALL",category:"Power & Accessories",image:"",description:"Small DC Fan"},
  {id:153,name:"INFRARED FAN DC 18V",category:"Power & Accessories",image:"",description:"18V Infrared Fan"},
  {id:155,name:"AMSTRAD LED REMOTE",category:"Power & Accessories",image:"",description:"LED Remote"}
];

const icons = {
  "HDMI & Cables": "⌁",
  "Speakers & Audio": "♫",
  "Batteries": "▰",
  "Tools & Equipment": "⚙",
  "Power & Accessories": "⏻",
  "Converters": "⇄"
};

let activeCategory = "All Products";

const grid = document.getElementById("productGrid");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("searchInput");

function askPrice(product) {
  if (!product) return;
  const message = `Hello OM SADHANA ELECTRONICS,
I would like to know the price and more information about this product:
Product: ${product.name}
${product.description || ""}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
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
        <p>${p.description || ""}</p>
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

if (grid && categoryList && searchInput) {
  searchInput.addEventListener("input", renderProducts);
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  renderCategories();
  renderProducts();
}

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () =>
    navigator.serviceWorker.register("./sw.js").catch(() => {})
  );
}

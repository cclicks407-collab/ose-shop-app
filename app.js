
const WHATSAPP_NUMBER = "919023886072";

const productData = [
[1,"D-341B HDMI 5 MTR","HDMI Cables","4K HD"],
[2,"MAXICOM CAT6 Cable","CAT6 Cables","Lengths available from 1.5m to 50m"],
[3,"USB Male/Female Wire","USB Male/Female Wires","MAXICOM | 1.5 Meter"],
[4,"3RCA AV Cable","3RCA Wires","Imported | 1.5 Meter"],
[5,"SAMCON Bluetooth Speaker","Speakers & Audio","Model I-50"],
[6,"DEVAJI Voice Amplifier","Speakers & Audio","1500mAh Battery"],
[7,"DEVAJI D575 Microphone","Speakers & Audio","Metal Body | Premium Box"],
[8,"KENTO-G Lavalier Mic","Speakers & Audio","Lavalier Microphone"],
[9,"VIPOW AA Cell","Batteries","2500mAh"],
[10,"VIPOW AAA Cell","Batteries","1100mAh"],
[11,"18650 Lithium Ion Battery","Batteries","4200mAh | 3.7V"],
[12,"DEVAJI Heat Gun","Tools & Equipment","For Electronics Work"],
[13,"Cordless Screwdriver","Tools & Equipment","Multiple Bits Included"],
[14,"Crimping Tool","Tools & Equipment","High Quality"],
[15,"Imported Wire Cutter & Stripper","Tools & Equipment","Heavy Duty"],
[16,"SAMCON 60W Soldering Iron","Tools & Equipment","60 Watt"],
[17,"4+4 Power Strip","Strips & Flex Boards","Pure Copper | 5 Yard Wire | Earthing"],
[18,"HDMI to VGA Converter","Converters","Other Converters Also Available"],
[19,"DEVAJI HDMI Cable 10M","HDMI Cables","10 Meter HDMI Cable"],
[20,"6+6 Power Strip","Strips & Flex Boards",""],
[21,"HARWARD MEGA FLEXBOARD","Strips & Flex Boards",""],
[22,"HARWARD HD FLEXBOARD","Strips & Flex Boards",""],
[23,"JME 16 AMP POWER STRIP","Strips & Flex Boards",""],
[24,"D-341 HDMI 1.5 MTR","HDMI Cables",""],
[25,"D-341A HDMI 3 MTR","HDMI Cables",""],
[26,"ALPINE CAR DC 4440 AMPLIFIER","Speakers & Audio","Car DC Amplifier"],
[27,"DSS VGA 1.5 MTR","VGA Cables","VGA Cable 1.5 Meter"],
[28,"JME POWER STRIP 16AMP 4+1 (2 YARD)","Strips & Flex Boards","16 Amp Power Strip"],
[29,"SONY LED SMART (SMALL)","Power & Accessories","Small Smart LED"],
[30,"SONY LED WITHOUT VOICE (NEW)","Power & Accessories","New LED Without Voice"],
[31,"ALPINE HT SPEAKER","Speakers & Audio","Home Theatre Speaker"],
[32,"CYCLE LIGHT & HORN","Power & Accessories","Cycle Light and Horn"],
[33,"HARD DISK CABLE","Power & Accessories","Hard Disk Cable"],
[34,"LG VOICE (MAGIC) WITHOUT VOICE","Power & Accessories","LG Remote"],
[35,"SAMCON SPEAKER MO-005 (5 INCH)","Speakers & Audio","5 Inch Speaker"],
[36,"MAXICOM M-448 42 INCH MOVABLE","Power & Accessories","42 Inch Movable Stand"],
[37,"SAMCON SPEAKER MO-004 (4 INCH)","Speakers & Audio","4 Inch Speaker"],
[38,"TOSHIBA LED REMOTE","Power & Accessories","LED Remote"],
[39,"SUNNYTON 4440 4 TONE (NEW)","Speakers & Audio","New 4 Tone Amplifier"],
[40,"PROJECT SENSOR","Power & Accessories","Project Sensor"],
[41,"MT-MS-18 MAGNETIC STRIP","Power & Accessories","Magnetic Strip"],
[42,"OVAL ON-OFF ROCKER SWITCH LED","Power & Accessories","LED Rocker Switch"],
[43,"ROTEX SPEAKER MO-1008 WITH WIRELESS MIC","Speakers & Audio","Speaker with Wireless Microphone"],
[44,"VIOLENT FAN BLOWER","Tools & Equipment","Fan Blower"],
[45,"MIST MAKER","Power & Accessories","Mist Maker"],
[46,"HARVARD 7+1 POWER STRIP 2.5Y","Strips & Flex Boards","7+1 Power Strip"],
[47,"HARVARD 5+1 POWER STRIP 2.5Y","Strips & Flex Boards","5+1 Power Strip"],
[48,"D-473 TYPE C TO 2P38 METAL 1.5MTR","Power & Accessories","Type C to 2P38 Metal Cable"],
[49,"SPEAKON JOINTER","Power & Accessories","Speaker Connector"],
[50,"SAMCON 3055 BOARD","Speakers & Audio","3055 Board"],
[51,"SAMCON 4440 BOARD","Speakers & Audio","4440 Board"],
[52,"NORM FUSE","Power & Accessories","Fuse"],
[53,"SAMCON 8 INCH CUBE SPEAKER","Speakers & Audio","8 Inch Cube Speaker"],
[54,"SAMCON 027 8 INCH DJ SPEAKER","Speakers & Audio","8 Inch DJ Speaker"],
[55,"DSS 25W SOLDER IRON","Tools & Equipment","25 Watt Soldering Iron"],
[56,"ROTEX 205 DOOR BELL DING DONG","Power & Accessories","Door Bell"],
[57,"SIR TIGAR AMPLIFIER","Speakers & Audio","Amplifier"],
[58,"SIR DHOOM AMPLIFIER","Speakers & Audio","Amplifier"],
[59,"HARVARD MICROPHONE CABLE 19/40/80","Mic Wires","Microphone Cable"],
[60,"BIG ROCKER LED WATERPROOF","Power & Accessories","Waterproof LED Rocker"],
[61,"FOUNTAIN MOTOR","Power & Accessories","Fountain Motor"],
[62,"AAVIR MIC MO-99V","Speakers & Audio","Microphone"],
[63,"VIROCA 9W LED BULB","Power & Accessories","9 Watt LED Bulb"],
[64,"D-40 2.5 YARDS THAAR (23/0040)","Power & Accessories","2.5 Yard Wire"],
[65,"SAMCON 023 8 INCH SPEAKER","Speakers & Audio","8 Inch Speaker"],
[66,"24/20 SPEAKER WIRE","Power & Accessories","Speaker Wire"],
[67,"40/76 SPEAKER WIRE","Power & Accessories","Speaker Wire"],
[68,"ROTEX 811 2 PIN MAIN CORD","Power & Accessories","2 Pin Main Cord"],
[69,"ROTEX 812 2 PIN MAIN CORD","Power & Accessories","2 Pin Main Cord"],
[70,"AMPLIFIER PANEL WITH MIC MO-124","Speakers & Audio","Amplifier Panel with Mic"],
[71,"MT T-HANDLE SOCKET WRENCH TSK7","Tools & Equipment","T Handle Socket Wrench"],
[72,"D-624 60W IRON TEMPERATURE CONTROL","Tools & Equipment","60W Temperature Control"],
[73,"ACER REMOTE WITHOUT VOICE","Power & Accessories","Acer Remote"],
[74,"IMPORTED 42 INCH FIXED STAND","Power & Accessories","42 Inch Fixed Stand"],
[75,"TENWOOD 306 TWEETER","Speakers & Audio","306 Tweeter"],
[76,"INDUCTION IC HYT 321","Power & Accessories","Induction IC"],
[77,"BLOWER CARBON","Tools & Equipment","Blower Carbon"],
[78,"AAVIR MIC MO-PRO A1","Speakers & Audio","Microphone"],
[79,"PROJECT SET SOLAR PANEL","Power & Accessories","Solar Panel Project Set"],
[80,"PROJECT SET WATER PUMP","Power & Accessories","Water Pump Project Set"],
[81,"SAMCON SP-60/61 4 INCH DOUBLE SPEAKER TOWER","Speakers & Audio","4 Inch Double Speaker Tower"],
[82,"SAMCON CLASS-D AMPLIFIER","Speakers & Audio","Class D Amplifier"],
[83,"HARVARD 7+7 POWER STRIP 2.5Y","Strips & Flex Boards","7+7 Power Strip"],
[84,"14500 3.7V AA DOUBLE","Batteries","3.7V Rechargeable Cell"],
[85,"HARVARD 4+1 POWER STRIP 2.5Y","Strips & Flex Boards","4+1 Power Strip"],
[86,"FOCUSE 521 SCREW DRIVER","Tools & Equipment","Screw Driver"],
[87,"FOCUSE 537 SCREW DRIVER","Tools & Equipment","Screw Driver"],
[88,"SAMCON SPEAKER MO-019 4 INCH","Speakers & Audio","4 Inch Speaker"],
[89,"SAMCON SPEAKER MO-002 3 INCH","Speakers & Audio","3 Inch Speaker"],
[90,"SAMCON DC CUBE 10 INCH","Speakers & Audio","10 Inch Speaker"],
[91,"SAMCON DC CUBE 8 INCH","Speakers & Audio","8 Inch Speaker"],
[92,"SAMCON DC CUBE 4 INCH","Speakers & Audio","4 Inch Speaker"],
[93,"SAMCON DC CUBE 6 INCH","Speakers & Audio","6 Inch Speaker"],
[94,"78040 IC","Power & Accessories","Electronic IC"],
[95,"JME 2 PIN 3 YARD MAIN CORD","Power & Accessories","3 Yard Main Cord"],
[96,"HARVARD FLEX BOX MEGA SHORT","Strips & Flex Boards","Mega Flex Box Short"],
[97,"HARVARD FLEX BOX HD SHORT","Strips & Flex Boards","Flex Box Short"],
[98,"SPEAKON PIN PLUG","Power & Accessories","Speaker Connector"],
[99,"HARVARD FLEX BOX HD LONG","Strips & Flex Boards","Flex Box Long"],
[100,"KIT","Power & Accessories","Electronic Kit"],
[101,"HARVARD FLEX BOX MEGA LONG","Strips & Flex Boards","Mega Flex Box Long"],
[102,"JME COMPUTER CORD 2 YARD","Power & Accessories","Computer Power Cord"],
[103,"P38 FEMALE TO 4 P38 FEMALE","Power & Accessories","Audio Connector Cable"],
[104,"ROTEX MO-MS-44 ORBIT BLUETOOTH SPEAKER","Speakers & Audio","Bluetooth Speaker"],
[105,"SAMCON MAGIC BOX WITH MIC SOCKET","Speakers & Audio","Magic Box with Mic Socket"],
[106,"SAMCON 12V 5 AMP PENCIL DRIVER","Power & Accessories","12V 5A Pencil Driver"],
[107,"SAMCON 12V 2 AMP PENCIL DRIVER","Power & Accessories","12V 2A Pencil Driver"],
[108,"ROTEX MEGAPHONE","Speakers & Audio","Megaphone"],
[109,"M-114 DUAL VHF MIC","Speakers & Audio","Dual VHF Microphone"],
[110,"SAMCON WIRELESS MIC WITH PCB MO-308","Speakers & Audio","Wireless Microphone"],
[111,"TAP ROLL BIG","Power & Accessories","Big Tape Roll"],
[112,"SAMCON 12 INCH SPEAKER 135M","Speakers & Audio","12 Inch Speaker"],
[113,"INDUCTION COOKER UNIVERSAL BOARD","Power & Accessories","Universal Induction Board"],
[114,"MAXICOM M-113 SINGLE VHF MIC","Speakers & Audio","Single VHF Microphone"],
[115,"ALPINE CLASS-D TOWER MO-HACKER","Speakers & Audio","Class D Tower"],
[116,"ALPINE DC TAP SMALL","Power & Accessories","Small DC Tap"],
[117,"SAMCON WIRED MIC MO-822","Speakers & Audio","Wired Microphone"],
[118,"JME 2 PIN 2 YARD MAIN CORD","Power & Accessories","2 Yard Main Cord"],
[119,"ROTEX SET-BOX MPG-4 MO-2121","Power & Accessories","Set Top Box"],
[120,"SANSUI LED REMOTE VOICE","Power & Accessories","Voice LED Remote"],
[121,"SMR HEATING PLATE 2000W INFRA","Power & Accessories","2000W Infrared Heating Plate"],
[122,"LED 3V 31 INCH 4K","Power & Accessories","31 Inch 4K LED"],
[123,"LED 3V 23 INCH 4K UNI","Power & Accessories","23 Inch 4K LED"],
[124,"GOLD O8E CA-188","Power & Accessories","Electronic Component"],
[125,"GOLD 16E","Power & Accessories","Electronic Component"],
[126,"MAXICOM M-639 HDMI 20M BOX","HDMI Cables","20 Meter HDMI Cable"],
[127,"5 INCH DC FAN","Power & Accessories","5 Inch DC Fan"],
[128,"JME 3 PIN GRAY MAIN CORD","Power & Accessories","3 Pin Main Cord"],
[129,"TATA PAIRING REMOTE LRIPL","Power & Accessories","Tata Pairing Remote"],
[130,"PHILIPS HT REMOTE","Power & Accessories","Philips Home Theatre Remote"],
[131,"JME IRON CORD 3 YARD","Power & Accessories","Iron Cord"],
[132,"MECO CLAMP METER 27 AUTO BL","Tools & Equipment","Clamp Meter"],
[133,"D-177 13.5V 1 AMP ADAPTOR CLIP","Adapters","13.5V 1A Adaptor"],
[134,"RE-PRO 12V 2 AMP ADAPTOR","Adapters","12V 2A Adaptor"],
[135,"K-36 CRYSTAL 65MTR BUNDLE","Power & Accessories","65 Meter Crystal Wire Bundle"],
[136,"VGA WIRE 30M","VGA Cables","30 Meter VGA Cable"],
[137,"OXYPO 12V 2 AMP","Adapters","12V 2A Adaptor"],
[138,"DVM 12V 2 AMP DUAL PIN","Adapters","12V 2A Dual Pin Adaptor"],
[139,"CORDLESS DOOR BELL 220V","Power & Accessories","220V Door Bell"],
[140,"DOLPHIN 10GM SOLDER WIRE","Tools & Equipment","10 Gram Solder Wire"],
[141,"SUNNYTON USB SET-TOP BOX PVC MP4","Power & Accessories","USB Set Top Box"],
[142,"AKSHA 5V 1 AMP AUTO CUT","Adapters","5V 1A Auto Cut Adaptor"],
[143,"AKSHA 5V 2 AMP AUTO CUT","Adapters","5V 2A Auto Cut Adaptor"],
[144,"MAXICOM M-638 HDMI 15M BOX","HDMI Cables","15 Meter HDMI Cable"],
[145,"MASTECH CLAMP METER M-266","Tools & Equipment","Clamp Meter"],
[146,"MAXICOM M-314 3 PIN CONVERSION PLUG","Power & Accessories","3 Pin Conversion Plug"],
[147,"M-57 HDMI 10MTR BOX","HDMI Cables","10 Meter HDMI Cable"],
[148,"4V 0.4 AMP BATTERY","Batteries","4V 0.4Ah Battery"],
[149,"INFRARED GLASS SMR-111","Power & Accessories","Infrared Glass"],
[150,"INDUCTION COOKER DC FAN BIG","Power & Accessories","Big DC Fan"],
[151,"INDUCTION COOKER DC FAN SMALL","Power & Accessories","Small DC Fan"],
[152,"INFRARED FAN DC 18V","Power & Accessories","18V Infrared Fan"],
[153,"AMSTRAD LED REMOTE","Power & Accessories","LED Remote"],

[154,"12V 1A Adapter","Adapters","Power Adapter"],
[155,"12V 2A Adapter","Adapters","Power Adapter"],
[156,"12V 3A Adapter","Adapters","Power Adapter"],
[157,"12V 5A Adapter","Adapters","Power Adapter"],
[158,"5V 1A Adapter","Adapters","Power Adapter"],
[159,"5V 2A Adapter","Adapters","Power Adapter"],
[160,"9V 1A Adapter","Adapters","Power Adapter"],
[161,"9V 2A Adapter","Adapters","Power Adapter"],
[162,"15V 1A Adapter","Adapters","Power Adapter"],
[163,"15V 2A Adapter","Adapters","Power Adapter"],
[164,"18V 1A Adapter","Adapters","Power Adapter"],
[165,"18V 2A Adapter","Adapters","Power Adapter"],
[166,"21V 2A Adapter","Adapters","Power Adapter"],
[167,"24V 2A Adapter","Adapters","Power Adapter"],
[168,"24V 3A Adapter","Adapters","Power Adapter"],
[169,"19.5V 2.1A Adapter","Adapters","Power Adapter"],
[170,"19.5V 3.42A Adapter","Adapters","Power Adapter"],
[171,"14V 1.5A Adapter","Adapters","Power Adapter"],
[172,"12V 1A Slim Adapter","Adapters","Slim Adapter"],
[173,"3V Brightness Adapter","Adapters","Adapter"],
[174,"9V Brightness Adapter","Adapters","Adapter"],

[175,"HDMI Cable 1.5M","HDMI Cables",""],
[176,"HDMI Cable 3M","HDMI Cables",""],
[177,"HDMI Cable 5M","HDMI Cables",""],
[178,"HDMI Cable 10M","HDMI Cables",""],
[179,"HDMI Cable 15M","HDMI Cables",""],
[180,"HDMI Cable 20M","HDMI Cables",""],
[181,"CAT6 Cable 1.5M","CAT6 Cables",""],
[182,"CAT6 Cable 3M","CAT6 Cables",""],
[183,"CAT6 Cable 5M","CAT6 Cables",""],
[184,"CAT6 Cable 10M","CAT6 Cables",""],
[185,"CAT6 Cable 15M","CAT6 Cables",""],
[186,"CAT6 Cable 20M","CAT6 Cables",""],
[187,"CAT6 Cable 25M","CAT6 Cables",""],
[188,"CAT6 Cable 30M","CAT6 Cables",""],
[189,"CAT6 Cable 50M","CAT6 Cables",""],
[190,"3RCA Wire 1.5M","3RCA Wires",""],
[191,"3RCA Wire 3M","3RCA Wires",""],
[192,"3RCA Wire 5M","3RCA Wires",""],
[193,"3RCA Wire 10M","3RCA Wires",""],
[194,"EP2 RCA Wire 1.5M","EP2 RCA Wires",""],
[195,"EP2 RCA Wire 3M","EP2 RCA Wires",""],
[196,"EP2 RCA Wire 5M","EP2 RCA Wires",""],
[197,"VGA Cable 1.5M","VGA Cables",""],
[198,"VGA Cable 3M","VGA Cables",""],
[199,"VGA Cable 5M","VGA Cables",""],
[200,"EP2 EP Wire 1.5M","EP2 EP Wires",""],
[201,"EP2 EP Wire 3M","EP2 EP Wires",""],
[202,"EP2 EP Wire 5M","EP2 EP Wires",""],
[203,"USB Male/Female Wire 1.5M","USB Male/Female Wires",""],
[204,"USB Male/Female Wire 3M","USB Male/Female Wires",""],
[205,"USB Male/Female Wire 5M","USB Male/Female Wires",""],
[206,"USB Male/Female Wire 20 Inch","USB Male/Female Wires",""],
[207,"Mic Wire 1.5M","Mic Wires",""],
[208,"Mic Wire 3M","Mic Wires",""],
[209,"Mic Wire 5M","Mic Wires",""],
[210,"Mic Wire 10M","Mic Wires",""],
[211,"Mic Wire 15M","Mic Wires",""],
[212,"Mic Wire 20M","Mic Wires",""],
[213,"Dish Cable","Dish Cables",""],
[214,"RJ45 Cable","RJ45 Cables",""],

[215,"7+1 Power Strip 2.5Y","Strips & Flex Boards",""],
[216,"5+1 Power Strip 2.5Y","Strips & Flex Boards",""],
[217,"7+7 Power Strip 2.5Y","Strips & Flex Boards",""],
[218,"4+1 Power Strip 2.5Y","Strips & Flex Boards",""],
[219,"JME 16 AMP Power Strip 4+1 (2 Yard)","Strips & Flex Boards",""],

[220,"MULTITEC Screwdriver 4075","Tools & Equipment",""],
[221,"MULTITEC Screwdriver 5100","Tools & Equipment",""],
[222,"MULTITEC Screwdriver 5150","Tools & Equipment",""],
[223,"MULTITEC Screwdriver 6100","Tools & Equipment",""],
[224,"MULTITEC Screwdriver 6100i","Tools & Equipment",""],
[225,"MULTITEC Screwdriver 6150","Tools & Equipment",""],
[226,"MULTITEC Screwdriver 6150i","Tools & Equipment",""],
[227,"MULTITEC Screwdriver 6200","Tools & Equipment",""],
[228,"MULTITEC Screwdriver 6200i","Tools & Equipment",""],
[229,"MULTITEC Screwdriver 6250","Tools & Equipment",""],
[230,"MULTITEC Screwdriver 6250i","Tools & Equipment",""],
[231,"MULTITEC Screwdriver 6300","Tools & Equipment",""],
[232,"MULTITEC Screwdriver T6150","Tools & Equipment",""],
[233,"MULTITEC Screwdriver T6150i","Tools & Equipment",""],
[234,"MULTITEC Screwdriver T6250","Tools & Equipment",""],
[235,"MULTITEC Screwdriver T6250i","Tools & Equipment",""],
[236,"MULTITEC Screwdriver STB-110","Tools & Equipment",""],
[237,"MULTITEC Screwdriver TSTB-220","Tools & Equipment",""],
[238,"MULTITEC Screwdriver STB-330","Tools & Equipment",""],
[239,"MULTITEC Screwdriver TST-6100i (With Tester)","Tools & Equipment",""],
[240,"MULTITEC Screwdriver TST-6150i (With Tester)","Tools & Equipment",""],
[241,"MULTITEC Screwdriver TST-6250i (With Tester)","Tools & Equipment",""],
[242,"MULTITEC Screwdriver DG 6150 (Rubber Grip)","Tools & Equipment",""],
[243,"MULTITEC Screwdriver DG 6200 (Rubber Grip)","Tools & Equipment",""],
[244,"MULTITEC Screwdriver DG 6250 (Rubber Grip)","Tools & Equipment",""],
[245,"MULTITEC Screwdriver STB 777IC","Tools & Equipment",""],
[246,"MULTITEC Screwdriver SDK-600","Tools & Equipment",""],
[247,"MULTITEC Screwdriver SDK-600i","Tools & Equipment",""],
[248,"MULTITEC MT-100 (Tester)","Tools & Equipment",""],
[249,"MULTITEC CK-18 Cutter","Tools & Equipment",""],
[250,"MULTITEC Allenkey Set (Small) 1.5","Tools & Equipment",""],
[251,"MULTITEC Allenkey Set (Big) 1.5 To ...","Tools & Equipment",""],
[252,"MULTITEC HBK-200 Extra Long","Tools & Equipment",""],

[253,"MULTITEC 02DX Wire Cutter","Tools & Equipment",""],
[254,"MULTITEC 06 Wire Cutter","Tools & Equipment",""],
[255,"MULTITEC 06-SS Wire Cutter","Tools & Equipment",""],
[256,"MULTITEC 07 Wire Cutter","Tools & Equipment",""],
[257,"MULTITEC 07-SS Wire Cutter","Tools & Equipment",""],
[258,"MULTITEC 012 Wire Cutter","Tools & Equipment",""],
[259,"MULTITEC 012-SS Wire Cutter","Tools & Equipment",""],
[260,"MULTITEC 68C Wire Cutter","Tools & Equipment",""],
[261,"MULTITEC 68C-SS Wire Cutter","Tools & Equipment",""],
[262,"MULTITEC 111 SS Wire Cutter","Tools & Equipment",""],
[263,"MULTITEC 150B Wire Cutter","Tools & Equipment",""],
[264,"MULTITEC 150B-SS Wire Cutter","Tools & Equipment",""],
[265,"MULTITEC 160B Wire Cutter","Tools & Equipment",""],
[266,"MULTITEC CC-200 Wire Cutter","Tools & Equipment",""],
[267,"MULTITEC 501 Wire Cutter","Tools & Equipment",""],
[268,"MULTITEC 535 Nose Plier","Tools & Equipment",""],
[269,"MULTITEC 555 Plier 8 Inch","Tools & Equipment",""],
[270,"MULTITEC 901 SS Wire Cutter","Tools & Equipment",""],
[271,"MULTITEC 902 SS Wire Cutter","Tools & Equipment",""],
[272,"MULTITEC GTK-500 Tool Kit","Tools & Equipment",""]
];

const CATEGORY_IMAGES = {
  "Adapters":
    "https://static.wixstatic.com/media/d70bf7_0e3e0d4645e14a4689d16e13f0208163~mv2.jpg/v1/fill/w_1000%2Ch_1000%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/d70bf7_0e3e0d4645e14a4689d16e13f0208163~mv2.jpg",

  "HDMI Cables":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Cable_TV_Box_Connectors_-_RCA_USB_HDMI_Cable_Input_Plugs.jpg",

  "CAT6 Cables":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Connectors_LAN_RCA_HDMI_SCART.jpg",

  "3RCA Wires":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Component_video_RCA.jpg",

  "EP2 RCA Wires":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Audio_Cable.JPG",

  "VGA Cables":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Vga-cable.jpg",

  "EP2 EP Wires":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Audio_Cable.JPG",

  "USB Male/Female Wires":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Cable_USB.jpg",

  "Mic Wires":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Audio_Cable.JPG",

  "Dish Cables":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Cable_TV_Box_Connectors_-_RCA_USB_HDMI_Cable_Input_Plugs.jpg",

  "RJ45 Cables":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Connectors_LAN_RCA_HDMI_SCART.jpg",

  "Speakers & Audio":
    "https://images.brilliantmade.com/uploads/variant_photo/photo/855605/7197-40-1.jpg",

  "Batteries":
    "https://www.quicktest.co.uk/cdn/shop/files/Batts1500x1500.jpg?v=1689837282",

  "Tools & Equipment":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Tools_66.jpg",

  "Converters":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Cable_TV_Box_Connectors_-_RCA_USB_HDMI_Cable_Input_Plugs.jpg",

  "Power & Accessories":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Extensioncord.jpg",

  "Strips & Flex Boards":
    "https://image.made-in-china.com/2f0j00PsSWUwnKwjrh/6-Outlets-Power-Strip-European-Schuko-Travel-Extension-Socket.webp",
};

const FLEXBOARD_IMAGE = "https://5.imimg.com/data5/RB/JG/JY/SELLER-74634649/flex-extension-board-500x500.jpg";

const products = productData.map(
  ([id, name, category, description, image = ""]) => {
    const productName = name.toUpperCase();

    let categoryImage = CATEGORY_IMAGES[category] || "";

    if (
      category === "Strips & Flex Boards" &&
      (productName.includes("FLEXBOARD") ||
       productName.includes("FLEX BOX"))
    ) {
      categoryImage = FLEXBOARD_IMAGE;
    }

    return {
      id,
      name,
      category,
      description,
      image: image || categoryImage
    };
  }
);

const icons = {
  "HDMI Cables": "⌁",
  "CAT6 Cables": "⌁",
  "3RCA Wires": "⌁",
  "EP2 RCA Wires": "⌁",
  "VGA Cables": "⌁",
  "EP2 EP Wires": "⌁",
  "USB Male/Female Wires": "⌁",
  "Mic Wires": "♫",
  "Dish Cables": "⌁",
  "RJ45 Cables": "⌁",
  "Adapters": "⌁",
  "Strips & Flex Boards": "▣",
  "Speakers & Audio": "♫",
  "Batteries": "▰",
  "Tools & Equipment": "⚙",
  "Converters": "⇄",
  "Power & Accessories": "⏻"
};

let activeCategory = "All Products";

const grid = document.getElementById("productGrid");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("searchInput");

function askPrice(product) {
  if (!product) return;

  const message =
    `Hello OM SADHANA ELECTRONICS,\n` +
    `I would like to know the price and more information about this product:\n` +
    `Product: ${product.name}\n` +
    `${product.description || ""}`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener"
  );
}

function renderCategories() {
  const categories = ["All Products", ...new Set(products.map(p => p.category))];

  categoryList.innerHTML = categories.map(category =>
    `<button class="category-btn ${category === activeCategory ? "active" : ""}" data-category="${category}">
      ${category}
    </button>`
  ).join("");

  categoryList.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderCategories();
      renderProducts();
    });
  });
}

let wishlist = JSON.parse(localStorage.getItem("oseWishlist")) || [];

function toggleWishlist(id) {
  id = Number(id);

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
  } else {
    wishlist.push(id);
  }

  localStorage.setItem("oseWishlist", JSON.stringify(wishlist));
  renderProducts();
}

function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();

  const filtered = products.filter(product =>
    (activeCategory === "All Products" || product.category === activeCategory) &&
    `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(term)
  );

  const resultCount = document.getElementById("resultCount");
  if (resultCount) resultCount.textContent = `${filtered.length} Products`;

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty">No products found.</div>';
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <article class="<button class="wishlist-btn" data-id="${product.id}" onclick="toggleWishlist(${product.id})">
  ${wishlist.includes(product.id) ? "❤️" : "🤍"}
</button>">
      <div class="product-visual">
        ${product.image
          ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
          : `<div class="product-placeholder">${icons[product.category] || "◇"}</div>
             <span class="photo-note">Product photo coming soon</span>`
        }
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description || ""}</p>
        <button class="ask-btn" data-id="${product.id}">Ask Price on WhatsApp ↗</button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".ask-btn").forEach(button => {
    button.addEventListener("click", () => {
      const product = products.find(p => p.id === Number(button.dataset.id));
      askPrice(product);
    });
  });
}

if (grid && categoryList && searchInput) {
  searchInput.addEventListener("input", renderProducts);

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  renderCategories();
  renderProducts();
}

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

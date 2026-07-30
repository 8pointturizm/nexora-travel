const data = {

tr:{

title:"Nexora Travel'e Hoş Geldiniz",

description:`İstanbul'da profesyonel seyahat hizmetleri sunuyoruz.

✔ Otel Rezervasyonu

✔ Havalimanı Transferi

✔ Günlük Turlar

✔ VIP Araç Hizmeti

✔ 7/24 Destek`,

contact:"İletişim",

button:"WhatsApp'tan Yaz",

message:"Merhaba, oteller ve diğer hizmetleriniz hakkında bilgi almak istiyorum.",
servicesTitle:"Hizmetlerimiz",

hotelTitle:"Otel Rezervasyonu",

transferTitle:"Havalimanı Transferi",

tourTitle:"Günlük Turlar",

vipTitle:"VIP Araç Hizmeti",
},

en:{

title:"Welcome to Nexora Travel",

description:`Professional travel services in Istanbul.

✔ Hotel Reservations

✔ Airport Transfers

✔ Daily Tours

✔ VIP Transportation

✔ 24/7 Support`,

contact:"Contact",

button:"Book on WhatsApp",

message:"Hello, I would like to get information about your hotels and travel services.",
servicesTitle:"Our Services",

hotelTitle:"Hotel Reservation",

transferTitle:"Airport Transfer",

tourTitle:"Daily Tours",

vipTitle:"VIP Transportation",
},

ar:{

title:"مرحبًا بكم في Nexora Travel",

description:`نقدم خدمات سياحية احترافية في إسطنبول.

✔ حجوزات الفنادق

✔ النقل من وإلى المطار

✔ الجولات اليومية

✔ سيارات VIP

✔ دعم على مدار الساعة`,

contact:"اتصل بنا",

button:"تواصل عبر واتساب",

message:"مرحبًا، أود الحصول على معلومات حول الفنادق وخدمات السفر لديكم.",
servicesTitle:"خدماتنا",

hotelTitle:"حجز الفنادق",

transferTitle:"النقل من وإلى المطار",

tourTitle:"الجولات اليومية",

vipTitle:"خدمة سيارات VIP",
}

};

const phone="905301041699";

function changeLanguage(lang){

document.getElementById("title").innerHTML=data[lang].title;

document.getElementById("description").innerHTML=data[lang].description.replace(/\n/g,"<br>");

document.getElementById("contactTitle").innerHTML=data[lang].contact;

document.getElementById("whatsappBtn").innerHTML=data[lang].button;

document.getElementById("whatsappBtn").href=
`https://wa.me/${phone}?text=${encodeURIComponent(data[lang].message)}`;
document.getElementById("whyTitle").innerHTML=data[lang].whyTitle;
document.getElementById("trustedTitle").innerHTML=data[lang].trustedTitle;
document.getElementById("priceTitle").innerHTML=data[lang].priceTitle;
document.getElementById("supportTitle").innerHTML=data[lang].supportTitle;
document.getElementById("vipTransferTitle").innerHTML=data[lang].vipTransferTitle;
}

changeLanguage("en");

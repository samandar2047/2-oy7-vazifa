//1

// let ism = "Abdulloh Buxoriy"; //+prompt('ism kiriting');
// let unli = "AEIOUaeiou";
// let son = 0;
// for (let i = 0; i < ism.length; i++) {
//   for (let j = 0; j < unli.length; j++) {
//     if (ism[i].includes(unli[j])) son += 1;
//   }
// }
// console.log(son);

// ===================================================================
//2

// let matn = "  salom dunyo ";
// console.log(matn.trim().toUpperCase());

//====================================================================
//3

// let matn = "salom dunyo qalaysan";
// let son = 0;
// for (let i = 0; i < matn.length; i++) {
//   if (matn.charAt(i) == "a") son += 1;
// }
// console.log(son);

//====================================================================
//4

// let sayt = "https://najottalim.uz";
// if (sayt.startsWith("https:") && sayt.endsWith(".uz"))
//   console.log("xavfsiz sayt");
// else console.log("Boshqa manzil");

//====================================================================
//5

// let matn = "Men Python organaman";
// let matn2 = matn.replace("Python", "JavaScript");
// let m = matn2.indexOf("J");
// console.log(matn2.slice(m, m + 10));

//===================================================================
//6

// let matn = "JS";
// let natija = `0: ${matn[0]}`;
// for (let i = 1; i < matn.length; i++) {
//   natija += ` , ${i}: ${matn[i]}`;
// }
// console.log(natija);

//====================================================================
//7

// let matn = "assalomu alaykum ustoz";
// console.log(matn.indexOf("a") + matn.lastIndexOf("a"));

//====================================================================
//8

// let soz = "Ha! ";
// console.log(soz.repeat(3).concat("Ketdik"));

//====================================================================
//9

// let matn = "salom bolalar";
// let natija = "";
// for (let i = 0; i < matn.length; i++) {
//   if (matn[i] == " ") natija += "";
//   else natija += matn[i];
// }
// console.log(natija);

//====================================================================
//11

// let kirishRuxsati = false;
// console.log(kirishRuxsati.toString());
// if (kirishRuxsati.toString().length == 5) console.log("ha");
// else console.log("yoq");

//====================================================================
//12

// let soz = "JavaScript";
// let yangisoz = "";
// for (let i = soz.length - 1; i >= 0; i--) {
//   yangisoz += soz[i];
// }
// console.log(yangisoz);

//====================================================================
//13

// let tel = prompt("telefon raqam kiriting");
// if (tel.length == 13 && tel.startsWith("+998")) {
//   console.log("O‘zbekiston raqami");
// } else console.log("Noto‘g‘ri format");

//====================================================================
//14

// let soz = " AliValiyev@Gmail.Com ";
// soz = soz.trim();
// soz = soz.toLowerCase();
// if (soz.includes("@")) console.log(soz);
// else console.log("ichida @ yoq");

//====================================================================
//15

// let soz = "Bu juda yomon kun bo‘ldi";
// if (soz.includes("yomon")) console.log(soz.replace("yomon", "*****"));

//====================================================================
//16

// let soz = "kompyuter";
// let yangisoz = "";
// for (let i = 0; i < soz.length; i += 2) {
//   yangisoz += soz[i];
// }
// console.log(yangisoz);

//====================================================================
//17

// let matn = "Mening yoshim 18 da, 2008-yilda tug‘ilganman";
// let a = 0;
// let raqam = "0123456789";
// for (let i = 0; i < matn.length; i++) {
//   if (raqam.includes(matn[i])) a += 1;
// }
// console.log(a);

//====================================================================
//18

// let karta = "8600123456789012";
// let yangi = "";
// for (let i = 1; i <= 12; i++) {
//   yangi += "*";
// }
// yangi += karta.slice(8, 12);
// console.log(yangi);

//====================================================================
//19

// let matn = " Bugun havo juda ham chiroyli ";
// matn = matn.trim();
// let sozsoni = 0;
// for (let i = 0; i < matn.length; i++) {
//   if (matn[i] == " ") sozsoni += 1;
// }
// console.log(sozsoni + 1);

//====================================================================
//20

// let toliqism = "Alisher Navoiy";
// console.log(
//   `${toliqism[0].toUpperCase()}.${toliqism[toliqism.indexOf(" ") + 1]}.`,
// );

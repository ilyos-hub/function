// JavaScript'da function (funksiya) — bu biror vazifani bajarish uchun yozilgan kodlar to‘plami.
//  Funksiya yordamida bir xil kodni qayta-qayta yozish shart bo‘lmaydi.

// function salomBer() {
//     console.log("Assalomu alaykum!");
// }

// salomBer();

// function — funksiya yaratish kalit so‘zi.
// salomBer — funksiya nomi.
// {} — funksiya ichidagi kodlar.
// salomBer() — funksiyani ishga tushirish (chaqirish).

//funksiyalarning turlari 

// function decloration 


// function qoshish(a, b) { 
//     console.log(a + b);
// }

// qoshish(5, 3);


//return qiymatni qaytaradi

// function qoshish(a, b) {
//     return a + b;
// }

// let natija = qoshish(10, 20);

// console.log(natija);

//function declorationnning avzaligi
// uni elon qilishdan oldin ham chaqirish mumkin

// salom();

// function salom() {
//     console.log("Salom");
// }



// Function Expression
// Funksiyani o'zgaruvchiga saqlash mumkin.

// let salom = function() {
//     console.log("Salom");
// };

// salom();

// let qoshish = function(a, b) {
//     return a + b;
// };

// console.log(qoshish(5, 3));



// Arrow Function
// Zamonaviy yozilish usuli.

// const salom = () => {
//     console.log("Salom");
// };

// salom();


// let qoshish = (a, b) => {
//     return a + b;
// };

// console.log(qoshish(10, 20));




  
// Math.random 0 dan 1 gacha bolgan sonlar ketma ketligi
// console.log(Math.random());

// Math.random()     // 0 dan 1 gacha
// Math.random()*10  // 0 dan 9.999 gacha
// Math.floor(...)   // butun son
// +1                // 1 dan 10 gacha

// let son = Math.floor(Math.random() * 10) + 1;
// console.log(son);

//Math.floor pastka qarab yaxlitlaydi
// console.log(Math.floor(5.9)); // 5
// console.log(Math.floor(3.1)); // 3

// Math.ceil yuqoriga qarab yaxlitlaydi

// console.log(Math.ceil(5.1)); // 6
// console.log(Math.ceil(3.2)); // 4

//Math.round butun songa yaxlitlaydi

// console.log(Math.round(5.4)); // 5
// console.log(Math.round(5.5)); // 6

// Math.max kattasini topadi
//console.log(Math.max(10, 5, 20, 7));

// Math.min kichkinasini topadi
// console.log(Math.min(10, 20, 30, ));

// Math.row darajaga oshiradi
//console.log(Math.pow(2, 3)); 
  
// Math.sqrt ildiz chiqaradi
// console.log(Math.sqrt(64));



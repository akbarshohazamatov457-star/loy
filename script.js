let name = prompt("oquvchi ismini kiriting:");
let ageInput = prompt("yoshini kiriting:");
let math = prompt("matematika bahosi:");
let english = prompt("ingliz tili bahosi:");
let it = prompt("it bahosi:");

let age = Number(ageInput);
let m = Number(math);
let e = Number(english);
let i = Number(it);

let average = Math.round((m + e + i) / 3);
let maxGrade = Math.max(m, e, i);
let minGrade = Math.min(m, e, i);

let result = average >= 60 ? "otdi" : "yiqildi";
let nameUpper = name.toUpperCase();
let nameLength = name.length;

let ageCheck = (age % 2 === 0) ? "juft" : "toq";

let topSubject = "";
if (maxGrade === m) topSubject = "matematika";
else if (maxGrade === e) topSubject = "ingliz tili";
else topSubject = "it";

 
console.log("Ismi: " + nameUpper); 
console.log("Birinchi harf: " + name[0]); 
console.log("Ism uzunligi: " + nameLength); 
console.log("Yoshi: " + age + " (" + ageCheck + ")");
console.log("Ortacha baho: " + average); 
console.log("Eng yuqori: " + maxGrade + " (" + topSubject + ")"); 
console.log("Eng past: " + minGrade); 
console.log("Natija: " + result); 

if (nameUpper.startsWith("A")) {
    console.log("o'quvchi ismi A bilan boshlanadi");
}


alert("Ochuvchi: " + nameUpper + "\n  Birinchi harf: "  + nameLength + "\n  Yoshi: " + age + " (" + ageCheck + ")\n  Ortacha baho: " + average + "\n  Eng yuqori: " + maxGrade + " (" + topSubject + ")\  nEng past: " + minGrade + "\  nNatija: " + result);

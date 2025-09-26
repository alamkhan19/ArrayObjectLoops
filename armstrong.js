// Armstrong ədədləri (1-999 arası)
console.log("Armstrong ədədləri:");
for (let num = 1; num <= 999; num++) {
  let digits = num.toString().split("").map(Number);
  let sum = 0;
  for (let d of digits) {
    sum += d ** 3;
  }
  if (sum === num) {
    console.log(num);
  }
}
// 1-10 vurma cədvəli
console.log("1-10 vurma cədvəli:");
for (let i = 1; i <= 10; i++) {
  let row = "";
  for (let j = 1; j <= 10; j++) {
    row += (i * j).toString().padStart(4, " ");
  }
  console.log(row);
}
// Verilmiş array-də ən böyük ədədin tapılması
let arr = [203, 19, 2, 13, 196, 86, 35, 77];
let maxNum = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > maxNum) {
    maxNum = arr[i];
  }
}
console.log("Array-dakı ən böyük ədəd:", maxNum);
// Verilmiş array-də ədədin olub-olmaması
let arr = [203, 19, 2, 13, 196, 86, 35, 77];
let axtarilan = 196; // burda istədiyin ədədi dəyişə bilərsən
let tapildi = false;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === axtarilan) {
    tapildi = true;
    break;
  }
}

if (tapildi) {
  console.log(axtarilan + " array-də mövcuddur.");
} else {
  console.log(axtarilan + " array-də yoxdur.");
}

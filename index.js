// Data Set 1
let markMass1 = 78;
let markHeight1 = 1.69;
let johnMass1 = 92;
let johnHeight1 = 1.95;


let markBMI = markMass1 / (markHeight1 ** 2);
let johnBMI = johnMass1 / (johnHeight1 ** 2);

if (markBMI > johnBMI) {
  console.log(`Mark's BMI (${markBMI.toFixed(1)}) is higher than John's (${johnBMI.toFixed(1)})!`);
} else if (johnBMI > markBMI) {
  console.log(`John's BMI (${johnBMI.toFixed(1)}) is higher than Mark's (${markBMI.toFixed(1)})!`);
} else {
  console.log(`Both have the same BMI (${markBMI.toFixed(1)})!`);
}


// Data Set 2
let markMass2 = 95;
let markHeight2 = 1.88;
let johnMass2 = 85;
let johnHeight2 = 1.76;


markBMI = markMass2 / (markHeight2 ** 2);
johnBMI = johnMass2 / (johnHeight2 ** 2);

if (markBMI > johnBMI) {
  console.log(`Mark's BMI (${markBMI.toFixed(1)}) is higher than John's (${johnBMI.toFixed(1)})!`);
} else if (johnBMI > markBMI) {
  console.log(`John's BMI (${johnBMI.toFixed(1)}) is higher than Mark's (${markBMI.toFixed(1)})!`);
} else {
  console.log(`Both have the same BMI (${markBMI.toFixed(1)})!`);
}
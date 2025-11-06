
console.log("Numbers from 1 to 50:");
for (let i = 1; i <= 50; i++) {
  console.log(i);
}


console.log("\nNon-negative numbers less than 25:");
for (let i = 0; i < 25; i++) {
  console.log(i);
}


console.log("\nNon-negative odd numbers less than 25:");
for (let i = 1; i < 25; i += 2) {
  console.log(i);
}


console.log("\nNon-negative numbers divisible by 3 less than 25:");
for (let i = 0; i < 25; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}


console.log("\nMultiples of 5 from 0 to 50:");
for (let i = 0; i <= 50; i += 5) {
  console.log(i);
}


console.log("\nMultiples of 2 or 3 less than 25, but not both:");
for (let i = 0; i < 25; i++) {
  const is2 = i % 2 === 0;
  const is3 = i % 3 === 0;
  if ((is2 || is3) && !(is2 && is3)) {
    console.log(i);
  }
}


console.log("\nMultiples of 2 and 3 but not multiples of 12 up to 100:");
for (let i = 0; i <= 100; i++) {
  if (i % 2 === 0 && i % 3 === 0 && i % 12 !== 0) {
    console.log(i);
  }
}
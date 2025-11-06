
console.log("Numbers from 50 to 1:");
for (let i = 50; i >= 1; i--) {
  console.log(i);
}


console.log("\nNon-negative numbers less than 25 (descending):");
for (let i = 24; i >= 0; i--) {
  console.log(i);
}


console.log("\nNon-negative odd numbers less than 25 (descending):");
for (let i = 23; i >= 1; i -= 2) {
  console.log(i);
}


console.log("\nNon-negative numbers divisible by 3 less than 25 (descending):");
for (let i = 24; i >= 0; i--) {
  if (i % 3 === 0) {
    console.log(i);
  }
}


console.log("\nMultiples of 5 from 50 to 0:");
for (let i = 50; i >= 0; i -= 5) {
  console.log(i);
}


console.log("\nMultiples of 2 or 3 less than 25, but not both (descending):");
for (let i = 24; i >= 0; i--) {
  const is2 = i % 2 === 0;
  const is3 = i % 3 === 0;
  if ((is2 || is3) && !(is2 && is3)) {
    console.log(i);
  }
}


console.log("\nMultiples of 2 and 3 but not multiples of 12 up to 100 (descending):");
for (let i = 100; i >= 0; i--) {
  if (i % 2 === 0 && i % 3 === 0 && i % 12 !== 0) {
    console.log(i);
  }
}   
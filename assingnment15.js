function getNthTermQuadratic(n) {
 
  let result = n * n + n;
  return result;
}


console.log(getNthTermQuadratic(5));


function getNthFactorial(n) {
  
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result = result * i;
  }

  return result;
}


console.log(getNthFactorial(5))



function getNthFibonacci(n) {
  
  let a = 1;
  let b = 1;

 
  if (n === 1 || n === 2) {
    return 1;
  }

  for (let i = 3; i <= n; i++) {
    let next = a + b;
    a = b;
    b = next;
  }

  return b;
}


function findHCF(a, b) {
  
  a = Math.abs(a);
  b = Math.abs(b);


  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }


  return a;
}


console.log(findHCF(48, 18)); 
console.log(findHCF(20, 30));

function findHCF(a, b) {
  
  a = Math.abs(a);
  b = Math.abs(b);

  
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }

  return a;
}

function findLCM(a, b) {
  
  a = Math.abs(a);
  b = Math.abs(b);

  
  let hcf = findHCF(a, b);
  let lcm = (a * b) / hcf;

  return lcm;
}


console.log(findLCM(12, 18)); 
console.log(findLCM(5, 7));  
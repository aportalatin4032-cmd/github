function oneplusavg(x,y){
    return 1+(x+y)/2
}

let a=6;
let b=9;
let c=2;

console.log("one plus average of a and b is", oneplusavg(a,b));
console.log("one plus average of b and c is", oneplusavg(b,c));

function oneplusavg(x,y){
    return 1+(x+y)/2
}

let d=23;
let e=94;
let f=27;

console.log("one plus average of d and e is", oneplusavg(a,b));
console.log("one plus average of e and f is", oneplusavg(b,c));
console.log("one plus average of d and f is", oneplusavg(a,c));


function findMinimum(a, b, c = Infinity) {
  return Math.min(a, b, c);
}


console.log(findMinimum(5, 10));       
console.log(findMinimum(5, 10, 2));

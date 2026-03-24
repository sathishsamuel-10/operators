// arithmetic operators
let x=12, y=4;
console.log(x+y);
console.log(x-y);
console.log(x*y);
console.log(x/y);
console.log(x%y);
console.log(x**y);

// increment and decrement
console.log(x++)
console.log(++x)
console.log(x--)

// asignment operators
let a=8;
console.log(a+=10);
console.log(a-=8);
console.log(a*=6);
console.log(a/=4);
console.log(a%=4);
console.log(a**=2);

// ternary operators 
let price=1000;
let discount=price>=999 ? "you have discount 25%" : price >=998 ? "your price below $999" : "null";
console.log(discount)

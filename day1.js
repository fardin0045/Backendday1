const {addToCart,changeQuantity} = require("./cartModule");

console.log("Hello, World!");
let l = [10,20,30,40,50]
let sum = 0;
l.forEach((value, index) =>{
    console.log(value,index);
    sum = sum +value;
})
console.log("S um is ",sum);
console.log(addToCart());
console.log(changeQuantity())


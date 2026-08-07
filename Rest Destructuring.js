// test title : rest destructuring
// Is method mei hum ne rest destructuring ko 
// use karte hoe array k first element ko alag or 
// baki array ko alag print krwana tha.
function getAndrestArray(array) {
    let [first,...rest] = array;
    return [first,rest];
};
let anyArray = [23,43,34,12,6];
console.log(getAndrestArray(anyArray));
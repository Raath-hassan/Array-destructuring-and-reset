// test title : shift() 
// Is me hum ne shift ko use kar k array k first 
// element ko alag or array ko alag print krwana 
// tha.
function getAndrestArray(array){
    let first = array[0];
    let rest = array.shift();
    return [first,array];
};
let anyArray = [23,43,34,12,6];
console.log(getAndrestArray(anyArray));
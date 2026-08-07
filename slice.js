// test title : slice() 
// Is me hum ne slice ka use karna tha bas baki 
// kam wohi tha first element ko alag or array ko
//  alag print krwana tha
function getAndrestArray(array){
    let first = array[0];
    let rest = array.slice(1);
    return [first,rest];
};
let anyArray = [23,43,34,12,6];
console.log(getAndrestArray(anyArray));
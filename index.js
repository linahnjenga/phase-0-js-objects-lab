//Write your code here
const products = ["Laptop","Phone","Headphones","Monitor"];
function logFirstProduct(array){
  console.log(array[0])
}
function updateProductName(arrayIndex, newName){
  products[arrayIndex] = newName;

}function addProduct(productName){
  products.push(productName);
}
function removeLastProduct(){
  products.pop()
}


//Needed for the tests to work. Don't modify
module.exports = {
  ...(typeof attendee !== 'undefined' && { attendee }),
  ...(typeof logAttendeeName !== 'undefined' && { logAttendeeName }),
  ...(typeof logTicketPrice !== 'undefined' && { logTicketPrice }),
  ...(typeof updateTicketType !== 'undefined' && { updateTicketType }),
  ...(typeof updateTicketPrice !== 'undefined' && { updateTicketPrice }),
  ...(typeof removeEventProperty !== 'undefined' && { removeEventProperty }),
  ...(typeof addCheckedInProperty !== 'undefined' && { addCheckedInProperty })
};
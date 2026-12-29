const prices = [1000, 2500, 500, 4000, 1500]
const highPrices = prices.filter((price) => price >= 1500)
const lowPrice=prices.filter((price)=>price<1500)
console.log(highPrices)
console.log(lowPrice)

const newprices=prices.map((prices) => {
 return prices*1.10
})

console.log(newprices)

const products = [
    { name: "Laptop", price: 250000, available: true },
    { name: "Mouse", price: 5000, available: true },
    { name: "Keyboard", price: 15000, available: false },
    { name: "Monitor", price: 120000, available: true }
]

const productsName=products.map( (product)=>{
return product.name
} )

console.log(productsName)
const result=products.find((product)=>{
    return product.name ==="Keyboard"
})

console.log(result)



const total = prices.reduce((accumulator, price) => {
    return accumulator+price
}, 0);

console.log(total)

const resulta = products.some((products)=>{
    return products.available   ===false
})

console.log(resulta)
const newResult=products.every((products)=>{
 return products.available === true
}) 
console.log(newResult)


 //slice() permet de récupérer une partie d'un tableau 
 // sans modifier le tableau original
 const productss = ["Laptop", "Mouse", "Keyboard", "Monitor", "Phone"];
 function getFirstThreeProducts(productss) {
    const result = productss.slice(1,3)
    return result
 }
 //splice() permet de supprimer, 
 // remplacer ou ajouter des éléments dans un tableau
 function removeProduct(products, productName){
     function removeProduct(products, productName) {
  const index = products.indexOf(productName);

  if (index !== -1) {
    products.splice(index, 1);
  }
  return products;
}
 }
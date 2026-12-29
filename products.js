const products = [
    { id: 1, name: "Laptop", price: 250000, available: true, stock: 5 },
    { id: 2, name: "Mouse", price: 5000, available: true, stock: 20 },
    { id: 3, name: "Keyboard", price: 15000, available: false, stock: 0 },
    { id: 4, name: "Monitor", price: 120000, available: true, stock: 8 },
    { id: 5, name: "Headphones", price: 25000, available: true, stock: 12 }
]

const isAvailable=products.filter((product)=> {
    return product.available
}) 
console.log(isAvailable)

const totalStock = products.reduce((accumulator, product) => {
    return ( product.price*product.stock )  + accumulator
}, 0);
console.log(totalStock)

const result=products.find((product)=>{
    return product.name ==="Mouse"
})
console.log(result)

    
console.log(findProduct("Headphones"))

function findProduct(productName) {
  const product = products.find((item) => item.name === productName);

  if (product) {
    return product;
  } else {
    return "Product not found";
  }
}
console.log(findProduct("Headphones"))

//Ajouter un produit au panier
const  cart=[]
function addToCart(productName, quantity) {
    const product = products.find((item) => item.name === productName)
       if(!product){
        return "product not found"
       }
    if (!product.available){
        return ` ${product.name} is not available`
    }
if (quantity<=0){
    return "invalid quantity "
}

if (quantity> product.stock){
    return ` not enough stock for ${product.name}`
}
 cart.push({
    id:product.id,
   name:product.name,
   price:product.price,
   quantity:quantity 
 })
  product.stock = quantity;
return `${product.name} added successfully`
}

addToCart("Laptop", 2);
addToCart("Headphones", 3);
addToCart("Keyboard", 1);
console.log(cart);

//calculer le total du panier
function calculateCartTotal(cart) {
return cart.reduce((accumulator, item) => {
    return accumulator + item.price * item.quantity
  }, 0)
 
}
console.log(calculateCartTotal(cart))
//supprimer un produit du panier
function removeFromCart(productName) {
  const item = cart.find((entry) => entry.name === productName);

  if (!item) {
    return "Product not found in cart";
  }

  const index = cart.indexOf(item);
  cart.splice(index, 1);

  return `${item.name} removed from cart`;
}
console.log(removeFromCart("Headphones"))

//modifier la quantité
function updateCartQuantity(productName, newQuantity) {
const item = cart.find((entry) => entry.name === productName);
  if (!item) {
    return "Product not found in cart";
  }

  if (!Number.isInteger(newQuantity) || newQuantity <= 0) {
    return "Invalid quantity";
  }

  const product = products.find((p) => p.id === item.id);
  if (!product || !product.available) {
    return `${productName} is not available`;
  }

  if (newQuantity > product.stock) {
    return `Not enough stock for ${productName}`;
  }

  item.quantity = newQuantity;
  return `Updated ${item.name} quantity to ${newQuantity}`;
}

//supprimer un produit du panier

function removeFromCart(productName) {
const index = cart.findIndex((entry) => entry.name === productName);
if (index === -1) {
    return "Product not found in cart";
  }
  cart.splice(index, 1);
  return "Product removed successfully";
}
//appliquer une réduction
function calculateFinalTotal(cart, discount) {
  if (typeof discount !== "number" || Number.isNaN(discount) || discount < 0 || discount > 100) {
    return "Invalid discount";
  }
  const total = cart.reduce((accumulator, item) => {
    return accumulator + item.price * item.quantity;
  }, 0);
  const discountAmount = (total * discount) / 100;
  return total - discountAmount;
}
//ajouter une taxe (VAT)
function calculateOrderTotal(cart, discount, taxRate) {
  if (
    typeof discount !== "number" ||
    Number.isNaN(discount) ||
    discount < 0 ||
    discount > 100
  ) {
    return "Invalid discount";
  }

  if (
    typeof taxRate !== "number" ||
    Number.isNaN(taxRate) ||
    taxRate < 0 ||
    taxRate > 100
  ) {
    return "Invalid tax rate";
  }
  const total = cart.reduce((accumulator, item) => {
    return accumulator + item.price * item.quantity;
  }, 0);
  const discountedTotal = total - (total * discount) / 100;
  const finalTotal = discountedTotal + (discountedTotal * taxRate) / 100;
  return finalTotal;
}
console.log(calculateOrderTotal(cart, 10, 19.25))

function calculateCartTotal(products) {
  return products
    .filter((product) => {
      return product.available && product.quantity > 0
    })
    .reduce((total, product) => {
      return total +(product.price * product.quantity)
    }, 0);
}

//Gestion du stock
function getAvailableProducts(products) {
  const isAvailable=products.filter((product)=> {
    return product.available && product.stock >0 && product.price >= 10000
})
return isAvailable
}

function calculateAvailableStockValue(products){
    const isAvailable=products.filter((product)=> {
    return product.available && product.stock >0 
})
const productStock=isAvailable.map( (product)=>{
return  product.price * product.stock
} )
 const total = productStock.reduce((accumulator, productStock) => {
    return accumulator + productStock
  }, 0);

return total
}

 function hasOutOfStockProduct(products) {
return products.some((product) => {
    return product.stock === 0
})
 }
 function areAllProductsAvailable(products){
return products.every((product) => {
    return product.available === true
})
 }

 //sort() permet de trier les éléments d'un tableau.
 const prices = [45000, 12000, 80000, 5000, 25000];

function sortPricesAscending(prices) {
    return prices.sort((a, b) => {
        return a - b;
    });
}

console.log(sortPricesAscending(prices));

function hasLanguage(languages, language) {
    return languages.includes(language)
}
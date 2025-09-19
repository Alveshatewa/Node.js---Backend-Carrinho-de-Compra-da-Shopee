import * as cartService from './services/cart.js'
import createItem from "./services/item.js"

console.log('Welcome to the Cart Shopee')

const cart = []

const itemOne = await createItem("Computador Dell", 5, 250.800)
const itemTwo = await createItem("Monitor Led", 10, 80.000)
const itemThree = await createItem("Plasma de 32 Polegadas", 30, 86.000)
const itemFour = await createItem("Teclado RGB Mecanico ", 3, 32.500)

// Adicionando itens ao carrinho

await cartService.addCartItem(cart, itemOne, itemTwo, itemThree,itemFour);

// Apagando itend do carrinho

 await cartService.deleteCartItemById(cart, itemOne)
 await cartService.deleteCartItemByName(cart, itemTwo.name)

// Removendo itens do carrinho

await cartService.removeCartItem(cart, 2)

// Exibindo os itens do carrinho

cartService.displayCartItem(cart)

// Exibindo os resultados
console.log( await cartService.calculateCartTotal(cart))


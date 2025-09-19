
async function addCartItem(cartUser, ...item){

 cartUser.push(...item)
 console.log('Item adicionado com sucesso ✔')

}

async function deleteCartItemByName(cartUser, productName){

    const indexName = cartUser.findIndex((item) => item.name === productName)

    if(indexName !== -1)
        cartUser.splice(indexName, 1)
    console.log(`${indexName} removido com sucesso ✔!`)

}

async function deleteCartItemById(cartUser, productId){

    const index = cartUser.findIndex((itemName) => itemName === productId)

    if(index !== -1)
        cartUser.splice(index, 1)
    console.log(`${index} removido com sucesso ✔!`)
}

async function removeCartItem(cartUser, productIndex){

        // let indexRemoved = productIndex - 1

        // if(productIndex >= 0 && productIndex < cartUser.length)
        //     cartUser.splice(indexRemoved, 1)

        const indexFound = cartUser.findIndex((product) => product.name === productIndex.name)

        if(indexFound == -1){
            console.log('Product not found at index!')
            return
        }

        if(cartUser[indexFound].quantity > 1){

            cartUser[indexFound] -= 1
            return
        }

        if(cartUser[indexFound].quantity == 1){

            cartUser.splice(indexFound, 1)
            return
        }
}

async function displayCartItem(cartUser){

    console.log('\n YOUR SHOPEE CART LIST \n')

    cartUser.forEach((element, index) => {

        console.log(`${index + 1}. Name: ${element.name} | Quantity: ${element.quantity} | Price: ${element.price} AKZ | SubTotal: ${element.subTotal()}`)
        
    });

}

async function calculateCartTotal(cartUser){
    
    const  totalCartValue = cartUser.reduce((total, item) => total + item.subTotal(), 0)

    console.log(`\n Seu total é: ${totalCartValue} \n`);
}

export  {
    addCartItem, 
    deleteCartItemByName, 
    deleteCartItemById,
    removeCartItem, 
    calculateCartTotal,
    displayCartItem
}
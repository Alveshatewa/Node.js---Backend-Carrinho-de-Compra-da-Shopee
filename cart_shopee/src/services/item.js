
async function createItem(name, quantity, price){

    return{
        name,
        quantity,
        price,
        subTotal: () => quantity * price
    }
}

export default createItem;
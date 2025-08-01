//Importe de modulos

import createItem from "../services/item.js";
import * as calservice from "../services/cart.js";

// vetor dos itens
const cart = [];

// criando os itens
let item1 = await createItem("Fio dental", 12.99, 3);
let item2 = await createItem("Escova", 2.99, 1);
let item3 = await createItem("Creme Dental", 5.99, 2);

// adicionando os itens ao carrinho
await calservice.addItem(cart, item1);
await calservice.addItem(cart, item2);
await calservice.addItem(cart, item3);

// exibindo os itens no carrinho
await calservice.displayCart(cart);

// calculando o total dos carrinho
await calservice.calculateTotal(cart);

// deletando um item do carrinho

await calservice.deleteItem(cart, item2.name);

// calculando novamente o carrinho
await calservice.removeItem(cart, item1);

await calservice.displayCart(cart);

await calservice.calculateTotal(cart);

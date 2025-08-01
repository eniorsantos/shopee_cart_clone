import * as sub from "../util/subtotal.js";
import createItem from "./item.js";

async function addItem(userCart, item) {
  userCart.push(item);
}

async function calculateTotal(userCart) {
  console.log(`Total do carrinho: |
  R$ ${userCart.reduce((total, item) => total + item.subtotal, 0)} |
  ----------------------------\n`);
}

async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);

  if (index !== -1) {
    userCart.splice(index, 1);
  }
}

async function displayCart(userCart) {
  console.log("Cart list");
  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - R$ ${item.price} - ${
        item.quantity
      } | Subtotal ${item.subtotal}`
    );
  });
  console.log("\n");
}

async function exluirItem(userCart, index) {
  const deleteIndex = index - 1;
  if (deleteIndex >= 0 && deleteIndex < userCart.length) {
    userCart.splice(deleteIndex, 1);
  }
}

async function removeItem(userCart, item) {
  const indexFound = userCart.findIndex((p) => p.name === item.name);

  if (indexFound == -1) {
    console.log("item não encontrado!");
    return;
  }

  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    userCart[indexFound].subtotal = await sub.calSubtotal(
      userCart[indexFound].price,
      userCart[indexFound].quantity
    );

    return;
  }

  if (userCart[indexFound].quantity == 1) {
    userCart.splice(indexFound, 1);

    return;
  }
}

export {
  addItem,
  calculateTotal,
  deleteItem,
  exluirItem,
  removeItem,
  displayCart,
};

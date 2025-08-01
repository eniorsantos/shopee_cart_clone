import * as sub from "../util/subtotal.js";

async function createItem(name, price, quantity) {
  return {
    name,
    price,
    quantity,
    subtotal: await sub.calSubtotal(price, quantity),
  };
}
export default createItem;

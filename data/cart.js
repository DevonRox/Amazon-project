export const cart = [];

export function addToCart(productId) {
  let matchingItem;

  const dropDownValue = document.querySelector(`.js-quantity-selector-${productId}`)

  const quantity = Number(dropDownValue.value)


    cart.forEach((cartItem) => {
      if (productId=== cartItem.productId) {
        matchingItem = cartItem;
      }
    });

    if (matchingItem) {
      matchingItem.quantity += quantity || 1;
    } else {
      cart.push({
      productId,
      quantity: quantity || 1
    })
    }
}
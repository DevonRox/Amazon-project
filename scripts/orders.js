import {orders, addOrder} from '../data/orders.js'
import {formatCurrency} from './utils/money.js'
import {products, getProduct, loadProductsFetch} from '../data/products.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {deliveryOptions, getDeliveryOption, calculateDeliveryDate} from '../data/deliveryoptions.js';
import {cart} from '../data/cart.js'

console.log(orders);


async function loadPage() {
  await loadProductsFetch();
  orderDone();
}

loadPage();


function orderDone() {
  let orderContainerHTML = '';


  orders.forEach((order) => {
    let orderProductsHTML = '';
    
    order.products.forEach((orderProduct) => {
      const productId = orderProduct.productId;
      const matchingProduct = getProduct(productId);
        orderProductsHTML += 
        `
        <div class="product-image-container">
            <img src="${matchingProduct.image}">
          </div>

          <div class="product-details">
            <div class="product-name">
              ${matchingProduct.name}
            </div>
            <div class="product-delivery-date">
              Arriving on: ${dayjs(orderProduct.estimatedDeliveryTime).format('MMMM D')}
            </div>
            <div class="product-quantity">
              Quantity: ${orderProduct.quantity}
            </div>
            <button class="buy-again-button button-primary">
              <img class="buy-again-icon" src="images/icons/buy-again.png">
              <span class="buy-again-message">Buy it again</span>
            </button>
          </div>

          <div class="product-actions">
            <a href="tracking.html">
              <button class="track-package-button button-secondary">
                Track package
              </button>
            </a>
          </div>
        `;
      });
      orderContainerHTML += 
      `
      <div class="order-header">
        <div class="order-header-left-section">
          <div class="order-date">
            <div class="order-header-label">Order Placed:</div>
            <div>${dayjs().format('MMMM D, YYYY')}</div>
          </div>
          <div class="order-total">
            <div class="order-header-label">Total:</div>
            <div>$${formatCurrency(order.totalCostCents)}</div>
          </div>
        </div>

        <div class="order-header-right-section">
          <div class="order-header-label">Order ID:</div>
          <div>${order.id}</div>
        </div>
      </div>

      <div class="order-details-grid">
        ${orderProductsHTML}
      </div>
      `;
    });

  document.querySelector('.js-order-container').innerHTML = orderContainerHTML

}

let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  document.querySelector('.js-cart-quantity').innerHTML = cartQuantity

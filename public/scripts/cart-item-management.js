const cartItemUpdateFormElements = document.querySelectorAll(
  ".cart-item-management"
);
const cartBadgeElements = document.querySelectorAll(".nav-items .badge");
const cartTotalPriceElement = document.getElementById("cart-total-price");

async function updateCartItem(event) {
  event.preventDefault();

  const form = event.target;

  const productId = form.dataset.productid;
  const csrfToken = form.dataset.csrf;
  const quantity = form.firstElementChild.value;

  let response;
  try {
    response = await fetch("/cart/items", {
      method: "PATCH",
      body: JSON.stringify({
        productId: productId,
        quantity: quantity,
        _csrf: csrfToken,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.log(error);
    alert("Something went wrong!");
    return;
  }
  if (!response.ok) {
    alert("Something went wrong!");
    return;
  }
  const responseData = await response.json();

  if (responseData.updatedCartItem.updatedItemPrice === 0) {
    form.parentElement.remove();
  } else {
    const cartItemTotalPriceElement =
      form.parentElement.querySelector(".cart-item-price");
    cartItemTotalPriceElement.textContent =
      responseData.updatedCartItem.updatedItemPrice.toFixed(2);
  }
  cartTotalPriceElement.textContent =
      responseData.updatedCartItem.newTotalPrice.toFixed(2);

  for (const cartBadgeElement of cartBadgeElements) {
    cartBadgeElement.textContent = +responseData.updatedCartItem.newTotalQuantity;
  }
}

for (const formElement of cartItemUpdateFormElements) {
  formElement.addEventListener("submit", updateCartItem);
}

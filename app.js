const API = "https://fakestoreapi.com/products";

const productListElement = document.getElementById("productList");
const loaderElement = document.getElementById("loader");
const popUpFormElement = document.getElementById("popUpForm");
const closeBtnElement = document.getElementById("closeBtn");
const selectBtnElement = document.getElementById("selectBtn");
const newItemBtnElement = document.getElementById("newItemBtn");
const titleElement = document.getElementById("title");
const imageElement = document.getElementById("image");
const priceElement = document.getElementById("price");
const submitBtnElement = document.getElementById("submitBtn");

loaderElement.style.display = "none";

popUpFormElement.style.display = "none";

newItemBtnElement.addEventListener("click", function () {
  popUpFormElement.style.display = "block";
});
closeBtnElement.addEventListener("click", function () {
  popUpFormElement.style.display = "none";
});
//JSON.parse converts BSON back to JSON format

async function fetchProducts() {
  loaderElement.style.display = "block";
  const response = await fetch(API);
  const fetchedProducts = await response.json();

  //Joining two arrays using a spread operator
  const products = [...customProducts, ...fetchedProducts];

  displayProducts(products);

  //console.log(result);

  //console.log(productHTMLS);

  //return result;
  //console.log(result);

  function displayProducts(products) {
    const productHTMLS = products
      .map(function (product) {
        const productCard = `<div id="productCard" class="productCard">
          <img
            src="${product.image}"
            alt=""
          />
          <h3>${product.title}</h3>
          <p>$${product.price}</p>
          <div class="button"><button onClick=addToCart() id="button">Add to cart</button></div>
        </div>
    `;
        return productCard;
      })
      .join(" ");
    productListElement.innerHTML = productHTMLS;
    loaderElement.style.display = "none";
  }

  const addToCartButton = document.getElementById("button");
  addToCartButton.addEventListener("click", addToCart);

  function addToCart() {}
}
fetchProducts();
//console.log(result);
const customProducts = JSON.parse(localStorage.getItem("custom-product")) || [];
console.log(customProducts);

popUpFormElement.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleElement.value;
  const image = imageElement.value;
  const price = priceElement.value;

  if (!title || !image || !price) {
    alert("All inputs are required");
    return;
  }
  const id = Date.now();

  const product = {
    id,
    title,
    image,
    price,
  };
  //console.log(product);

  customProducts.push(product);
  fetchProducts();

  //CHANGE TO BSON FORMAT TO STORE IT IN THE LOCAL STORAGE
  localStorage.setItem("custom-product", JSON.stringify(customProducts));
  popUpFormElement.style.display = "none";
});

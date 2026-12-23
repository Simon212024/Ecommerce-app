const API = "https://fakestoreapi.com/products";

const productListElement = document.getElementById("productList");
const loaderElement = document.getElementById("loader");
loaderElement.style.display = "none";

async function fetchProducts() {
  loaderElement.style.display = "block";
  const response = await fetch(API);
  const result = await response.json();

  //console.log(result);

  const productHTMLS = result
    .map(function (product) {
      const productCard = `<div id="productCard" class="productCard">
          <img
            src="${product.image}"
            alt=""
          />
          <h3>${product.title}</h3>
          <p>$${product.price}</p>
          <div class="button"><button id="button">Add to cart</button></div>
        </div>
    `;
      return productCard;
    })
    .join(" ");
  //console.log(productHTMLS);

  //return result;
  //console.log(result);

  productListElement.innerHTML = productHTMLS;
  loaderElement.style.display = "none";
}
fetchProducts();
//console.log(result);

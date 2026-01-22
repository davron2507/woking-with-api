const API_URL = "https://6970e3e378fec16a63ff5c5b.mockapi.io/uzum";

fetch(API_URL)
  .then((res) => res.json())
  .then((data) => getData(data))
  .catch((error) => console.log(error));
let cardWrapper = document.querySelector(".card_wrapper");

function getData(data) {
  data.forEach((value) => {
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
        <img
            src=${value.img}
            />
          <div class="price">
            <h3 class="card_price">${value.cardPrice}</h3>
            <h3 class="cash-price">${value.cashPrice}</h3>
          </div>
          <p class="description">${value.title}</p>
          <div class="rate">
            <p class="rating" class="rating" >⭐️ ${ value.rate} </p>
          </div>
          <button class="savat">🗑️ Ertaga</button>


        `;
    cardWrapper.append(card)
  });
}

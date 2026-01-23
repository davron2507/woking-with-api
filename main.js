const API_URL = "https://6970e3e378fec16a63ff5c5b.mockapi.io/uzum";

fetch(API_URL)
  .then((res) => res.json())
  .then((data) => {
    getData(data);
    updateCart();
  })
  .catch((error) => console.log(error));

let cardWrapper = document.querySelector(".card_wrapper");
let savatWrapper = document.querySelector(".savat_wrapper");
let countElement = document.querySelector(".count");

let cart = JSON.parse(localStorage.getItem("uzum_cart")) || [];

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
            <p class="rating" class="rating" >⭐️ ${value.rate} </p>
          </div>
          <button class="savat" onclick = "addKorzinka(${value.id}, '${value.title}', '${value.cardPrice}', '${value.img}' )">🗑️ Ertaga</button>


        `;
    cardWrapper.append(card);
  });
}

function addKorzinka(id, title, price, img) {
  id = Number(id);
  let existItem = cart.find((e) => (e.id == id));
  if (existItem) {
    existItem.quantity++;
  } else {
    cart.push({
      id: id,
      title: title,
      price: price,
      img: img,
      quantity: 1,
    });
  }
  updateCart();
}

function updateCart() {
  let totalItems = cart.reduce((sum, num) => sum + num.quantity, 0);
  countElement.textContent = totalItems;
  localStorage.setItem('uzum_cart', JSON.stringify(cart))
  

  if (cart.length === 0) {
    savatWrapper.innerHTML = `
    <div class="savat_header">
        <h3>Savatingiz</h3>
        <label for="toggle">
          <i class="fa-solid fa-x"></i>
        </label>
    </div>
    <div class="noInfo">
    <img src="https://uzum.uz/static/img/shopocat.490a4a1.png" alt="">
    
    <p style="text-align: center; padding: 50px 0; color: #7e818c;">Savatingiz bo'sh</p>
    </div>
    
  `;
    return;
  }

  let totalPrice = cart.reduce((sum, item) => {
    let price = parseInt(item.price.replace(/\s/g, ''))
    return sum + (price*item.quantity)
  }, 0)



savatWrapper.innerHTML = `
  <div class="savat_header">
      <h3>Savatingiz ${totalItems} mahsulot</h3>
      <label for="toggle">
        <i class="fa-solid fa-x"></i>
      </label>
  </div>

  ${cart.map(item => `
      <div class="inSavat">
        <img src="${item.img}" alt="" />
        <div class="detailsTitle">
          <h3 class="detailText">${item.title}</h3>
          <h3 class="detailPrice">${item.price} so'm</h3>
          <div class="addingBtn">
            <button class="minusBtn" onclick="decreaseQuantity(${item.id})">-</button>
            <span class="num amount">${item.quantity}</span>
            <button class="plusBtn" onclick="increaseQuantity(${item.id})">+</button>
          </div>
        </div>
        <div class="Trash" onclick="removeFromCart(${item.id})">
          <i class="fa-regular fa-trash-can"></i>
        </div>
      </div>
    `).join('')}


    <div style="padding: 20px; border-top: 2px solid #7f4dff; margin-top: 20px;">
      <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
        <h3>Jami:</h3>
        <h3 style="color: #7f4dff;">${totalPrice.toLocaleString()} so'm</h3>
      </div>
      <button onclick = "buyurtmaBerish()" style="width: 100%; padding: 15px; background-color: #7000ff; color: white; border: none; border-radius: 15px; font-size: 16px; cursor: pointer;">
        Buyurtma berish
      </button>
    </div>
`


}




function decreaseQuantity(id){
  let item = cart.find((e) => e.id == id)
  if(item){
    if(item.quantity > 1){
      item.quantity--
    }else{
      removeFromCart(id)
      return
    }
    updateCart()
  }
 }

 function increaseQuantity(id){
  let item = cart.find((e) => e.id == id)
  if(item){
    
      item.quantity++
   
    
    updateCart()
  }
 }

 function removeFromCart(id){
  cart = cart.filter((e) => e.id != id)
  updateCart()
 }

 function buyurtmaBerish(){
  let ans = confirm("Buyurtma berishni Tasdiqlaysizmi ?")
  console.log(ans)
  if(ans == true){
    alert("Buyurtmangiz 24 soat ichida yetqazilib beriladi 🎉 ")
    cart = []
    updateCart()
  }
  
 }
let cartCount = 0
async function dataProduct() {
    const respone = await fetch("data.json");
    const data = await respone.json();

    let result = data.map(item => {
        return {
            images: item.image,
            names: item.name,
            categorys: item.category,
            prices: item.price
        }
    })

    let listItems = document.querySelector('.products');

    for (let i = 0; i < result.length; i++) {

        let card = document.createElement('div');
        card.classList.add('cards');

        card.innerHTML = `
          <img class="menuImage" src="${result[i].images.desktop}" alt="">
          <button class="addCart"><img src="assets/images/icon-add-to-cart.svg" alt=""> Add to Cart</button>
          <button class="addeItem"><img class="decrement" src="assets/images/icon-decrement-quantity.svg" alt=""> <span
              class="count">1x</span> <img class="increment" src="assets/images/icon-increment-quantity.svg" alt=""></button>
          <div class="text">
            <p>${result[i].names}</p>
            <h4>${result[i].categorys}</h4>
            <b>${result[i].prices}$</b>
          </div>
    `;

        listItems.appendChild(card);



        const countItem = card.querySelector('.count');
        const addeItemBtn = card.querySelector('.addeItem');
        const cardBtnAdde = card.querySelector('.addCart');
        const increaseItem = card.querySelector('.increment');
        const decreaseItem = card.querySelector('.decrement');
        const checkOut = document.querySelector('.checkOut h3')
        let checkout = document.querySelector('.checkout h2');

        let count = 1;


        function itemCount() {
            if (count <= 0) {
                addeItemBtn.style.display = 'none';
                cardBtnAdde.style.display = 'flex';
            }
        }


        const cartList = document.querySelector('.list');
        const cartNotList = document.querySelector('.no-list');
        const carbon = document.querySelector('.carbon');
        const cartCountText = document.querySelector('#cartCountText');

        const detailsText = document.querySelector('#confirmList');

        const menuImage = card.querySelector(".menuImage");
        cardBtnAdde.addEventListener('click', function () {
            count = 1;
            countItem.innerHTML = count;
            this.style.display = 'none';
            addeItemBtn.style.display = 'flex';
            countItem.innerHTML = count;

            menuImage.classList.add("active")



            const item = result[i]


            cartList.insertAdjacentHTML('beforeend', `
             <div id="cartItem${i}">
            <p>${item.categorys}</p>
            <div class="spaceItem">
            <div class="textCart">
            <b id="countPerProduct${i}">1x</b>
            <p style="color:#c9aea6;">@ $${item.prices}</p>
            <p id="totalPrice${i}">$${item.prices}</p>
            </div>
          <div class="removeItem">
          <button id="deleteItem${i}"><img src="assets/images/icon-remove-item.svg" alt=""></button>
            </div>
          </div>
        <hr>
        </div>`)
            cartCount++
            cartCountText.innerHTML = `Your Cart (${cartCount})`
            if (cartList.childElementCount === 0) {
                cartNotList.style.display = 'block';
                carbon.style.display = 'none';
            } else {
                cartNotList.style.display = 'none';
                carbon.style.display = 'flex'
            }


            let total = parseFloat(checkOut.innerHTML.replace('$', ''));
            checkOut.innerHTML = `$ ${(total + item.prices)}`
            checkout.innerHTML = checkOut.innerHTML



            detailsText.insertAdjacentHTML('beforeend', `
  <li>
          <div class="order">
            <div class="imgwrap">
              <img src="${item.images.desktop}" alt="">
            </div>
            <div class="details">
              <p>${item.categorys}</p>
              <div class="info">
                <div class="infoOrder">
                  <b id="confirmCount${i}">1x</b>
                  <p>@ $${item.prices}</p>
                </div>
                <div class="priceInfo">
                  <b id="confirmTotal${i}">$${item.prices}</b>
                </div>
              </div>
            </div>
          </div>
        </li>
        <hr>
`);

            countPro(item);
        })




        function countPro(item) {
            const countPerProduct = document.querySelector(`#countPerProduct${i}`);
            let checkOut = document.querySelector('.checkOut h3')
            let checkout = document.querySelector('.checkout h2')
            const confirmCount = document.querySelector(`#confirmCount${i}`);
            increaseItem.onclick = () => {
                count++
                countItem.innerHTML = count
                countPerProduct.innerHTML = `${count}x`
                if (confirmCount) confirmCount.innerHTML = `${count}x`;
                cartCount++
                document.querySelector('#cartCountText').innerHTML = `Your Cart (${cartCount})`;
                document.querySelector(`#totalPrice${i}`).innerHTML = `$${(item.prices * count)}`;
                let total = parseFloat(checkOut.innerHTML.replace('$', ''));
                checkOut.innerHTML = `$${(total + item.prices)}`
                checkout.innerHTML = checkOut.innerHTML


            }
            decreaseItem.onclick = () => {
                if (count > 0) {
                    count--;
                }

                countItem.innerHTML = count;
                itemCount();

                countPerProduct.innerHTML = `${count}x`;
                if (confirmCount) confirmCount.innerHTML = `${count}x`;

                cartCount--;
                document.querySelector('#cartCountText').innerHTML = `Your Cart (${cartCount})`;

                document.querySelector(`#totalPrice${i}`).innerHTML =
                    `$${item.prices * count}`;

                let total = parseFloat(checkOut.innerHTML.replace('$', ''));
                checkOut.innerHTML = `$${total - item.prices}`;
                checkout.innerHTML = checkOut.innerHTML;

                if (count === 0) {
                    menuImage.classList.remove("active");
                    addeItemBtn.style.display = 'none';
                    cardBtnAdde.style.display = 'flex';
                }

                if (cartCount <= 0) {
                    clearCart();
                }
            };

            const deleteItem = document.querySelector(`#deleteItem${i}`);
            deleteItem.onclick = function () {
                detailsText.innerHTML = '';
                document.querySelector(`#cartItem${i}`).remove();

                let total = parseFloat(checkOut.innerHTML.replace('$', ''));
                checkOut.innerHTML = `$${(total - item.prices * count)}`
                checkout.innerHTML = checkOut.innerHTML
                cartCount -= count;
                count = 1;

                menuImage.classList.remove("active");


                cartCountText.innerHTML = `Your Cart (${cartCount})`
                if (cartList.childElementCount === 0) {
                    cartNotList.style.display = 'block';
                    carbon.style.display = 'none';
                } else {
                    cartNotList.style.display = 'none';
                    carbon.style.display = 'flex'
                }

                addeItemBtn.style.display = 'none';
                cardBtnAdde.style.display = 'flex';


            }
        }


        const confirmBtn = document.querySelector('.confirmBtn button');
        const listConfirmPage = document.querySelector('.orderConfirm')
        const checkoutBtn = document.querySelector('#checkoutBtn');

        const closeCofirmPage = document.querySelector('#checkoutBtn');
        function listConfirm() {
            confirmBtn.onclick = () => {
                listConfirmPage.style.display = 'block';
                document.querySelector('.overlay').style.display = 'block';
                listConfirmPage.style.display = 'block';
            }

            closeCofirmPage.onclick = () => {
                listConfirmPage.style.display = 'none';
            }


            checkoutBtn.onclick = () => {
                window.location.reload();
                document.querySelector('.overlay').style.display = 'none';
            };
        }
        listConfirm();

    }

}
dataProduct();

function clearCart() {
    cartCount = 0;


    document.querySelector('#cartCountText').innerHTML = `Your Cart (0)`;
    document.querySelector('.list').innerHTML = '';
    document.querySelector('#confirmList').innerHTML = '';
    document.querySelector('.checkOut h3').innerHTML = '$0';
    document.querySelector('.no-list').style.display = 'block';
    document.querySelector('.carbon').style.display = 'none';
}

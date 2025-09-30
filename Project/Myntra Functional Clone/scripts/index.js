let bagItems;
OnLoad();
function OnLoad(){
  let bagItemsStr = localStorage.getItem('bagItems');
  bagItems =bagItemsStr ? JSON.parse(bagItemsStr) :[];
displayItemOnHomePage();
displayBagIcon();
}

function AddToBag(itemId){
  bagItems.push(itemId);
    localStorage.setItem('bagItems', JSON.stringify(bagItems));
  displayBagIcon();
}

function displayBagIcon(){
let bagItemCountElement = document.querySelector('.bag-item-count');
if(bagItems.length > 0){
   bagItemCountElement.style.visibility = 'visible';
  bagItemCountElement.innerText = bagItems.length;
}else{
  bagItemCountElement.style.visibility = 'hidden';
}

}


function displayItemOnHomePage(){
let itemsContaineElement = document.querySelector('.items-container');
if (!itemsContaineElement){
  return}
let innerHtml= '';

items.forEach(item=>{
  innerHtml+=`<div class="item-container">
    <img class="item-image" src="${item.image}" alt="item image">
    <div class="rating">
        ${item.rating.stars}⭐ | ${item.rating.count}
    </div>
    <div class="company-name">${item.company}</div>
    <div class="item-name">${item.item_name}</div>
    <div class="price">
        <span class="current-price">Rs.${item.current_price}</span>
        <span class="original-price">Rs.${item.original_price}</span>
        <span class="discount">(${item.discount_percentage}% OFF)</span>
    </div>
    <button class="button-Add-Bag" onClick="AddToBag(${item.id})">Add To Cart</button>
      </div>`;
})

itemsContaineElement.innerHTML = innerHtml  ;
}

      // Single Item Created For Demo
// let item = {
//   item_image :'images/1.jpg',

// rating :{
//   stars: 4.5,
//   noOfReviews: 1400,
// },
// company_name: 'Carlton London',
// item_name: 'Rhodium-plated CZ floral',
// current_price: 606,
// original_price:1045,
// discount_percentage:42


// }
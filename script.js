// You can get your API keys at https://developer.marvel.com/account
const publicKey = "";
const privateKey = "";
const md5 = function(d){var r = M(V(Y(X(d),8*d.length)));return r.toLowerCase()};function M(d){for(var _,m="0123456789ABCDEF",f="",r=0;r<d.length;r++)_=d.charCodeAt(r),f+=m.charAt(_>>>4&15)+m.charAt(15&_);return f}function X(d){for(var _=Array(d.length>>2),m=0;m<_.length;m++)_[m]=0;for(m=0;m<8*d.length;m+=8)_[m>>5]|=(255&d.charCodeAt(m/8))<<m%32;return _}function V(d){for(var _="",m=0;m<32*d.length;m+=8)_+=String.fromCharCode(d[m>>5]>>>m%32&255);return _}function Y(d,_){d[_>>5]|=128<<_%32,d[14+(_+64>>>9<<4)]=_;for(var m=1732584193,f=-271733879,r=-1732584194,i=271733878,n=0;n<d.length;n+=16){var h=m,t=f,g=r,e=i;f=md5_ii(f=md5_ii(f=md5_ii(f=md5_ii(f=md5_hh(f=md5_hh(f=md5_hh(f=md5_hh(f=md5_gg(f=md5_gg(f=md5_gg(f=md5_gg(f=md5_ff(f=md5_ff(f=md5_ff(f=md5_ff(f,r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+0],7,-680876936),f,r,d[n+1],12,-389564586),m,f,d[n+2],17,606105819),i,m,d[n+3],22,-1044525330),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+4],7,-176418897),f,r,d[n+5],12,1200080426),m,f,d[n+6],17,-1473231341),i,m,d[n+7],22,-45705983),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+8],7,1770035416),f,r,d[n+9],12,-1958414417),m,f,d[n+10],17,-42063),i,m,d[n+11],22,-1990404162),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+12],7,1804603682),f,r,d[n+13],12,-40341101),m,f,d[n+14],17,-1502002290),i,m,d[n+15],22,1236535329),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+1],5,-165796510),f,r,d[n+6],9,-1069501632),m,f,d[n+11],14,643717713),i,m,d[n+0],20,-373897302),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+5],5,-701558691),f,r,d[n+10],9,38016083),m,f,d[n+15],14,-660478335),i,m,d[n+4],20,-405537848),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+9],5,568446438),f,r,d[n+14],9,-1019803690),m,f,d[n+3],14,-187363961),i,m,d[n+8],20,1163531501),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+13],5,-1444681467),f,r,d[n+2],9,-51403784),m,f,d[n+7],14,1735328473),i,m,d[n+12],20,-1926607734),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+5],4,-378558),f,r,d[n+8],11,-2022574463),m,f,d[n+11],16,1839030562),i,m,d[n+14],23,-35309556),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+1],4,-1530992060),f,r,d[n+4],11,1272893353),m,f,d[n+7],16,-155497632),i,m,d[n+10],23,-1094730640),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+13],4,681279174),f,r,d[n+0],11,-358537222),m,f,d[n+3],16,-722521979),i,m,d[n+6],23,76029189),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+9],4,-640364487),f,r,d[n+12],11,-421815835),m,f,d[n+15],16,530742520),i,m,d[n+2],23,-995338651),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+0],6,-198630844),f,r,d[n+7],10,1126891415),m,f,d[n+14],15,-1416354905),i,m,d[n+5],21,-57434055),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+12],6,1700485571),f,r,d[n+3],10,-1894986606),m,f,d[n+10],15,-1051523),i,m,d[n+1],21,-2054922799),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+8],6,1873313359),f,r,d[n+15],10,-30611744),m,f,d[n+6],15,-1560198380),i,m,d[n+13],21,1309151649),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+4],6,-145523070),f,r,d[n+11],10,-1120210379),m,f,d[n+2],15,718787259),i,m,d[n+9],21,-343485551),m=safe_add(m,h),f=safe_add(f,t),r=safe_add(r,g),i=safe_add(i,e)}return Array(m,f,r,i)}function md5_cmn(d,_,m,f,r,i){return safe_add(bit_rol(safe_add(safe_add(_,d),safe_add(f,i)),r),m)}function md5_ff(d,_,m,f,r,i,n){return md5_cmn(_&m|~_&f,d,_,r,i,n)}function md5_gg(d,_,m,f,r,i,n){return md5_cmn(_&f|m&~f,d,_,r,i,n)}function md5_hh(d,_,m,f,r,i,n){return md5_cmn(_^m^f,d,_,r,i,n)}function md5_ii(d,_,m,f,r,i,n){return md5_cmn(m^(_|~f),d,_,r,i,n)}function safe_add(d,_){var m=(65535&d)+(65535&_);return(d>>16)+(_>>16)+(m>>16)<<16|65535&m}function bit_rol(d,_){return d<<_|d>>>32-_}

const content = document.querySelector("div.content");
const popup = document.querySelector('div.popup');

let globalData;

let cartItems = [];


fetch(`https://gateway.marvel.com/v1/public/comics?ts=${Date.now()}&apikey=${publicKey}&hash=${md5(Date.now() + privateKey + publicKey)}`, {
	method: "get",
	headers: {
        "Content-Type": "application/json"
    },
})
.then(response => response.json())
.then(data => {
    data["data"]["results"].map(item => item['avaliable'] = true);
    globalData = data["data"]["results"];
    createComicsCards(globalData);
})
.then(() => {
    console.log(sessionStorage.getItem('123496'));
    globalData.map(item => {
        data = sessionStorage.getItem(item.id);
        if (data != null) {
            data = JSON.parse(data);
            cartItems.push(data);
            globalData.map((v, index) => {
                if (v.id == item.id) {
                    globalData[index]['avaliable'] = false;
                }
            });
            createComicsCards(globalData);
            updateCartItems();
        }
    });
});


function createComicsCards(data) {
    data.map(item => {
        createComicsCard(item);
    });
}
function limitedString(str, limit) {
    return str.split(" ").slice(0, limit).join(" ");
}
function createComicsCard(item) {
    const card = document.createElement("div");
    card.classList.add("card");

    const cardImage = document.createElement("img");
    if (item["images"][0]) {
        cardImage.classList.add("card__image");
        cardImage.src = `${item["images"][0]["path"]}.${item["images"][0]["extension"]}`;
    }

    const noCardImage = document.createElement("div");
    noCardImage.classList.add("no-card-image");
    noCardImage.textContent = "No image";

    const cardTitle = document.createElement("div");
    cardTitle.classList.add("card__title");
    cardTitle.textContent = item["title"];

    const cardDescription = document.createElement("div");
    cardDescription.classList.add("card__description");
    if (!["", "#N/A", null].includes(item["description"])) {
        cardDescription.textContent = limitedString(item["description"], 30);
    } else {
        cardDescription.textContent = "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Minima perspiciatis labore at placeat tempora adipisci molestias non, hic sunt! Itaque maiores rerum dignissimos sed doloribus totam reiciendis debitis iusto deserunt?";
    }
    
    const cardList = document.createElement("ul");
    cardList.classList.add("card__list");
    
    const cardAuthors = document.createElement("li");
    cardAuthors.classList.add("card__authors");
    let cardAuthorsTitle = document.createElement('span');
    let cardAuthorsData = document.createElement('label');
    cardAuthorsTitle.textContent = 'Authors:';
    cardAuthorsData.textContent = item["creators"]["items"].length !== 0 ? item["creators"]["items"].map(item => ` ${item.name}`).slice(0, 3) : ' no data';
    cardAuthors.appendChild(cardAuthorsTitle);
    cardAuthors.appendChild(cardAuthorsData);

    const cardCharacters = document.createElement("li");
    cardCharacters.classList.add("card__characters");
    let cardCharactersTitle = document.createElement('span');
    let cardCharactersData = document.createElement('label');
    cardCharactersTitle.textContent = 'Characters:';
    cardCharactersData.textContent = item["characters"]["items"].length !== 0 ? item["characters"]["items"].map(item => ` ${item.name}`).slice(0, 3) : ' no data';
    cardCharacters.appendChild(cardCharactersTitle);
    cardCharacters.appendChild(cardCharactersData);

    const cardDate = document.createElement("li");
    cardDate.classList.add("card__date");
    let cardDateTitle = document.createElement('span');
    let cardDateData = document.createElement('label');
    cardDateTitle.textContent = 'Date:';
    cardDateData.textContent = ' ' + item["dates"][0]["date"].toString().slice(0, 10);
    cardDate.appendChild(cardDateTitle);
    cardDate.appendChild(cardDateData);

    const cardPrice = document.createElement("li");
    cardPrice.classList.add("card__date");
    let cardPriceTitle = document.createElement('span');
    let cardPriceData = document.createElement('label');
    cardPriceTitle.textContent = 'Price:';
    cardPriceData.textContent = item["prices"][0] ? ' ' + item["prices"][0]["price"] + "$" : ' no data';
    cardPrice.appendChild(cardPriceTitle);
    cardPrice.appendChild(cardPriceData);

    const cardLeft = document.createElement("div");
    cardLeft.classList.add("card__left");

    const cardRight = document.createElement("div");
    cardRight.classList.add("card__right");

    const cardRightFooter = document.createElement("div");
    cardRightFooter.classList.add("card__right__footer");

    if (item["images"][0]) {cardLeft.appendChild(cardImage);}
    else {cardLeft.appendChild(noCardImage);}
    cardList.appendChild(cardAuthors);
    cardList.appendChild(cardCharacters);
    cardList.appendChild(cardDate);
    cardList.appendChild(cardPrice);
    cardRight.appendChild(cardTitle);
    cardRight.appendChild(cardDescription);
    cardRight.appendChild(cardList);
    cardRight.appendChild(cardRightFooter);
    cardRightFooter.appendChild(createCounter());
    let addButton = createAddButton(item);
    cardRightFooter.appendChild(addButton);
    if (!item['avaliable']) {
        addButton.disabled = true;
    }
    card.appendChild(cardLeft);
    card.appendChild(cardRight);
    content.appendChild(card);
}
function createCounter() {
    let counter = 1;

    const container = document.createElement('div');
    container.classList.add('counter');

    const counterLabel = document.createElement('label');
    counterLabel.classList.add('counter__label');
    counterLabel.textContent = counter.toString();

    const buttonIncrement = document.createElement('button');
    buttonIncrement.classList.add('counter__button-inc');
    buttonIncrement.textContent = '+';
    buttonIncrement.addEventListener('click', function() {counter++; counterLabel.textContent = counter.toString();})

    const buttonDecrement = document.createElement('button');
    buttonDecrement.classList.add('counter__button-dec');
    buttonDecrement.textContent = '-';
    buttonDecrement.addEventListener('click', function() {
        if (counter > 1) {
            counter--;
            counterLabel.textContent = counter.toString();
        }
    })

    container.appendChild(buttonDecrement);
    container.appendChild(counterLabel);
    container.appendChild(buttonIncrement);

    return container;
}
function createAddButton(item) {
    const addButton = document.createElement('button');
    addButton.classList.add('add-button');
    addButton.textContent = 'Add to cart';
    addButton.addEventListener('click', function() {
        cartItems.push([item, +addButton.parentElement.querySelector('label.counter__label').textContent]);
        updateCartItems();
        item['avaliable'] = false;
        content.textContent = '';
        createComicsCards(globalData);
        sessionStorage.setItem(item.id, JSON.stringify([item, +addButton.parentElement.querySelector('label.counter__label').textContent]));
    });

    if (item['avaliable']) {
        addButton.disabled = false;
    } else {
        addButton.disabled = true;
    }

    return addButton;
}
function cartButtonListener() {
    document.querySelector('button.cart').addEventListener('click', () => {
        popup.classList.add('opened');
        // document.body.classList.add('overflow-hidden');
    });
    document.querySelector('div.popup button.close').addEventListener('click', () => {
        popup.classList.remove('opened');
        // document.body.classList.remove('overflow-hidden');
    });
}
function updateCartItems() {
    document.querySelector('div.popup__cards').textContent = '';
    cartItems.map(item => {
        createCartItem(item);
    });
    let totalPrice = 0;
    cartItems.map(item => {totalPrice += +item[0]["prices"][0]["price"]*item[1]});
    document.querySelector('div.popup__total-price').textContent = `Total: ${totalPrice.toFixed(2)}$`;
}
function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.classList.add('popup__card');

    const cardImage = document.createElement("img");
    if (item[0]["images"][0]) {
        cardImage.classList.add("card__image");
        cardImage.src = `${item[0]["images"][0]["path"]}.${item[0]["images"][0]["extension"]}`;
    }

    const noCardImage = document.createElement("div");
    noCardImage.classList.add("no-card-image");
    noCardImage.textContent = "No image";

    const cartImgDiv = document.createElement('div');
    cartImgDiv.classList.add('card__img');
    
    cartImgDiv.appendChild(item[0]['images'][0] ? cardImage : noCardImage);

    const cartDesc = document.createElement('div');
    cartDesc.classList.add('card__desc');

    const cartTitle = document.createElement('div');
    cartTitle.classList.add('card__title');
    cartTitle.textContent = item[0]['title'];

    const cartQuantity = document.createElement('div');
    cartQuantity.classList.add('card__quantity');
    cartQuantity.textContent = `Quantity: ${item[1]}`;

    const cartPrice = document.createElement('div');
    cartPrice.classList.add('card__price');
    cartPrice.textContent = `${(+item[0]["prices"][0]["price"]*item[1]).toFixed(2)}$`;

    const removeCard = document.createElement('button');
    removeCard.textContent = 'Remove';
    removeCard.addEventListener('click', () => {
        const index = cartItems.findIndex(cartItem => cartItem[0].id === item[0].id);
        cartItems = [
            ...cartItems.slice(0, index),
            ...cartItems.slice(index + 1)
        ];
        item[0]['avaliable'] = true;
        content.textContent = '';
        createComicsCards(globalData);
        updateCartItems();
        sessionStorage.removeItem(item.id);
    })

    cartDesc.appendChild(cartTitle);
    cartDesc.appendChild(cartQuantity);
    cartItem.appendChild(cartImgDiv);
    cartItem.appendChild(cartDesc);
    cartItem.appendChild(cartPrice);
    cartPrice.appendChild(removeCard);
    document.querySelector('div.popup__cards').appendChild(cartItem);
}
cartButtonListener();

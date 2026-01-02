import { getStockData } from "./fakeStockAPI.js";

setInterval(function() {
    const stockData = getStockData();
    ShowStockData(stockData)
}, 1500)

let prevPrice = null;

function ShowStockData(stockData) {
    const stockName = document.getElementById("stockName");
    const stockSymbol = document.getElementById("stockSymbol");
    const stockPrice = document.getElementById("stockPrice");
    const stockTime = document.getElementById("stockTime");
    const stockIcon = document.getElementById("stockIcon");

    const { name, symbol, price, time } = stockData;

    const img = document.createElement('img');
    img.src = price > prevPrice ? 'svgs/up.svg' : price < prevPrice ? 'svgs/down.svg' : 'svgs/right.svg'
    img.alt = 'none'
    img.width = 20;
    img.height = 20;

    stockIcon.innerHTML = ''
    stockIcon.appendChild(img)

    stockName.innerText = `Name: ${name}`;
    stockSymbol.innerText = `Symbol: ${symbol}`;
    stockPrice.innerText = `Price: ${price}`;
    stockTime.innerText = `Time: ${time}`;

    prevPrice = price
}   
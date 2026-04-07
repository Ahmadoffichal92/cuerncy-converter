// const apiUrl = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"
// const apiUrl = "https://v6.exchangerate-api.com/v6/YOUR_API_KEY/latest"; 
// const apiUrl ="https://v6.exchangerate-api.com/v6/741545057f0c95a962fc984f/latest/USD" 
// const apiUrl = "https://v6.exchangerate-api.com/v6/{741545057f0c95a962fc984f}/latest/USD" 
const  dropdowns  = document.querySelectorAll(".dropdown select")
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select")
const toCurr = document.querySelector(".to select")
const msg = document.querySelector(".massage")

for(let select of dropdowns){
    for(currCode in countryList){
        let newOption  = document.createElement("option")
        newOption.innerText = currCode;
        newOption.value =currCode
        if (select.name === "from" && currCode === "USD"){
            newOption.selected="selected" ;
        }else  if (select.name === "to" && currCode === "PKR"){
            newOption.selected="selected" ;
        }select.append(newOption);
    }
select.addEventListener("change",(evt)=>{
updateFlage(evt.target);

})
}
// 2nd/////////////////flag
const updateFlage = (element)=>{
 let  currCode = element.value
 let countryCode = countryList[currCode];//isko braket men q likha he?
let  newSource = `https://flagsapi.com/${countryCode}/flat/64.png`;
 let img = element.parentElement.querySelector("img")
 img.src = newSource;
}

// 3rd/////////

btn.addEventListener("click", async (evt) =>{
evt.preventDefault();
let amount = document.querySelector("form input")
let amountValue = amount.value;
// console.log(amount.value);
if ( amountValue <= 0 || amountValue ===""){
    alert("Pease Enter Value Abale Currency")
    amountValue = 1;
    amount.value ="1"
}

const URL = `${apiUrl}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
let response = await fetch(URL)

let data = await response.json()
let rate = data [toCurr.value.toLowerCase()];

let finalAmoun = amountValue * rate;
msg.innerText = `${amountValue} ${fromCurr.value} = ${ finalAmoun } ${toCurr.value}`
})


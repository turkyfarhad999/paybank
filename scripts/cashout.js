document.getElementById("cashout-btn")
.addEventListener("click",function(){
   let money=totalmoney("balance")
let agent=agentNumber("cashout-num")
let cash=amount("cashout-amount")
const pin=document.getElementById("user-pin").value ;
    
console.log(pin)
if(pin=='4008'){

    if(cash>money){
        alert("insufficient value");
        return;
    }else{
       
          money=money-cash;
         setbalance(money); 
          const transbox = document.getElementById("transbox");

        const newTrans = document.createElement("div");
        newTrans.classList.add("bg-white", "p-3", "rounded-xl", "mb-2");

        newTrans.innerHTML = `
            <h1 class="font-bold">Cash out</h1>
            <p>${new Date().toLocaleString()}</p>
        `;

        transbox.appendChild(newTrans);
    }
    
}
else{
    alert("wrong")
}
})
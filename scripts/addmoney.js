
document.getElementById("addmoney-btn")
.addEventListener("click",function(){
    const bankaccountno=agentNumber("bank-num")
let moneybeforecashin=totalmoney("balance");
const cashinAmount=amount("cashin-amount");
const bankName=document.getElementById("back-selection");
const bank=bankName.value 
const pin=keys("cashout-pass")
   if(bank=="Select Bank"){
    alert("Select a bank kindly")
   }else{
    if(bankaccountno.length!=11){
        alert("please enter correct Number")
    }
    else{
        if(pin=="4008"){
            moneybeforecashin+=cashinAmount;
            setbalance(moneybeforecashin);
           
          const transbox = document.getElementById("transbox");

        const newTrans = document.createElement("div");
        newTrans.classList.add("bg-white", "p-3", "rounded-xl", "mb-2");

        newTrans.innerHTML = `
            <h1 class="font-bold">Money Added</h1>
            <p>${new Date().toLocaleString()}</p>
        `;

        transbox.appendChild(newTrans);
        }else{
            alert(" you entered the wrong pin number , try again!")
        }
    }
   }
    
})
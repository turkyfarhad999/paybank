
document.getElementById("bill-btn")
.addEventListener("click",function(){
    const billernum=agentNumber("bill-num")
let moneybill=totalmoney("balance");
const billamount=amount("bill-amount");
const bankN=document.getElementById("bill-selection");
const way=bankN.value 
const pin=keys("bill-pass")
   if(way=="Select"){
    alert("Select a way kindly")
   }else{
    if(billernum.length!=11){
        alert("please enter correct Number")
    }
    else{
        if(pin=="4008"){
            moneybill-=billamount;
            setbalance(moneybill);
           
            const transbox = document.getElementById("transbox");

        const newTrans = document.createElement("div");
        newTrans.classList.add("bg-white", "p-3", "rounded-xl", "mb-2");

        newTrans.innerHTML = `
            <h1 class="font-bold">Pay bill</h1>
            <p>${new Date().toLocaleString()}</p>
        `;

        transbox.appendChild(newTrans);
        }else{
            alert(" you entered the wrong pin number , try again!")
        }
    }
   }
    
})
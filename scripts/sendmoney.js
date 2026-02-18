document.getElementById("user-btn")
.addEventListener("click",function(){
   let moneyuser=totalmoney("balance")
let agentuser=agentNumber("user-num")
let cashuser=amount("user-amount")
const pinuser=keys("user-pass")
console.log(pinuser)
if(pinuser==='4008'){
   
   
    if(cashuser>moneyuser){
        alert("insufficient value");
        return;
    }else{
        
          moneyuser=moneyuser-cashuser;
         setbalance(moneyuser); 
        const transbox = document.getElementById("transbox");

        const newTrans = document.createElement("div");
        newTrans.classList.add("bg-white", "p-3", "rounded-xl", "mb-2");

        newTrans.innerHTML = `
            <h1 class="font-bold">Money send</h1>
            <p>${new Date().toLocaleString()}</p>
        `;

        transbox.appendChild(newTrans);
    }
    
}
})
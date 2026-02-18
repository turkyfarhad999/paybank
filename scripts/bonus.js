
document.getElementById("bonus-btn")
.addEventListener("click",function(){
    let money=totalmoney("balance")
let agent=agentNumber("Bonus-num")
if(agent==="turkygoat"){
    money+=1000;
    setbalance(money);
    const transbox = document.getElementById("transbox");

        const newTrans = document.createElement("div");
        newTrans.classList.add("bg-white", "p-3", "rounded-xl", "mb-2");

        newTrans.innerHTML = `
            <h1 class="font-bold">Get bonus</h1>
            <p>${new Date().toLocaleString()}</p>
        `;

        transbox.appendChild(newTrans);
}
})
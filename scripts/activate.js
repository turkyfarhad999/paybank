
function active(id){
    const buton=document.getElementById(id)
    document.getElementById("addmoney").classList.add("hidden")
    document.getElementById("trans").classList.add("hidden")
    document.getElementById("Bills").classList.add("hidden")
    document.getElementById("GetBonus").classList.add("hidden")
    document.getElementById("sendMoney").classList.add("hidden")
    document.getElementById("cashout").classList.add("hidden")
    buton.classList.remove("hidden");
}
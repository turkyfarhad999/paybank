function totalmoney(id){
   const money= document.getElementById(id);
   return Number(money.innerText);
}
function agentNumber(id){
    const agentnumb=document.getElementById(id);
    return agentnumb.value;
}
function amount(id){
    const amountofmoney=document.getElementById(id);
    return Number(amountofmoney.value);
}
function keys(id){
    const pass=document.getElementById(id);
    return pass.value;
}
function  setbalance(value){
    document.getElementById("balance").innerText=value;
}
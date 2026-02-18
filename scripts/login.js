document.getElementById('login-btn')
.addEventListener("click",function(){
    const num=document.getElementById("input-num")
    const number=num.value
    const pass=document.getElementById("pass")
    const password=pass.value
    if(number=='01300741925'&&password=='4008'){
        alert("login successfully")
        window.location.assign("home.html")
    }
    else{
        alert(" login failed")
    }
})
// console.log("login function is coming")
document.getElementById("login-btn").addEventListener("click", function(){
    // console.log("log in successfully")
    //1- get the mobile number
    const numberInput = document.getElementById("input mobilNo");
    const contactNumber = numberInput.value;
    console.log(contactNumber);

    // 2- get the Pin input
    const inputPin = document.getElementById("input-Pin");
    const pin = inputPin.value;
    console.log(pin)
    // 3-match Pin & mobil 
    if(contactNumber=="01234567890" && pin == "1234"){
    // 3-1: True ....> alert...> Homepage
    alert("log in successfully");

    // window.location.replace("/home.html")   eta use korle browser record rakhe na tai back e jauya jay na
    window.location.assign("/home.html");
    }else{
        // 3-2: False ....> alert...> Return
        alert("login Failed");
        return;
    }
})
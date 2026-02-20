console.log('login functionality coming');
document.getElementById("login-btn").addEventListener("click", function(){
    // console.log("login button clicked");
    // 1- get the mobile number input
    const inputNumber = document.getElementById("input-number");
    const contactNumber = inputNumber.value;
    console.log(contactNumber);
    // 2- get the pin
    const inputPin = document.getElementById("input-pin");
    const pin = inputPin.value;
    console.log(pin);
    // 3- match mobile number & pin
    if(contactNumber == "01961023916" && pin == "1234"){
         // 3-1 true :::>> alart> homepage
        alert("login success");

    // window.location.replace("/home/home.html");
    window.location.assign("/home/home.html");

    }else{
      // 3-1 false :::>> alart> return
        alert("login Failled");
        return;
    }
  
}); 
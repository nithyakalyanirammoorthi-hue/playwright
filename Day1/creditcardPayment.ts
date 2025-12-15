//alias name for values
type paymentMethod = "UPI" | "CreditCard" | "Paypal"
function makePayment(paymentName:paymentMethod) {    
if(paymentName==="UPI"){
    console.log(`The payment type selected is ${paymentName}`);    
}
else if (paymentName==="CreditCard") {
        console.log(`The payment type selected is ${paymentName}`);    
}else {
    console.log(`The payment type selected is ${paymentName}`);  

}
}
makePayment("UPI")
makePayment("CreditCard")

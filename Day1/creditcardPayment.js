function makePayment(paymentName) {
    if (paymentName === "UPI") {
        console.log("UPI");
    }
    else if (paymentName === "CreditCard") {
        console.log("CreditCard");
    }
    else {
        console.log("Paypal");
    }
}
makePayment("UPI");
makePayment("CreditCard");

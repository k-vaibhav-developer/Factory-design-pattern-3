class StripePayment {
    pay(amount){
        console.log(`Paid ${amount} using Stripe`);
    }
}

class PaypalPayment {
    pay(amount){
        console.log(`Paid ${amount} using Paypal`);
    }
}

export { StripePayment, PaypalPayment };
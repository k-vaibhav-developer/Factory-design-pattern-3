import { StripePayment, PaypalPayment } from "./Payment.js";

const paymentMethods = {
    stripe: () => new StripePayment(),
    paypal: () => new PaypalPayment(),
};

export default class PaymentFactory {
    static createPayment(method){
        const creator = paymentMethods[method];
        if(!creator) throw new Error("Invalid payment method");
        return creator();
    }
};
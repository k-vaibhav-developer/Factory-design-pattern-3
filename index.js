import PaymentFactory from "./PaymentFactory.js";

// const payment1 = PaymentFactory.createPayment("PhonePe");
const payment2 = PaymentFactory.createPayment("stripe");
const payment3 = PaymentFactory.createPayment("paypal");

payment2.pay(1200);
payment3.pay(2400);
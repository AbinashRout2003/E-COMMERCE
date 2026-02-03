import React from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

const PaypalButton = ({ amount, onSuccess, onError }) => {
  console.log("amount", amount)
  return (
    <PayPalScriptProvider
      options={{ clientId: "AQciwOIvCUB0Mz2l-GWN1owto5HblZmjHbNL4UKqU9Mx7-hkhx51eea_uHi-e6F6KdJstaSo-mYQ6XFF", currency: "USD" }}
    >
      <PayPalButtons
        style={{ layout: "vertical" }}
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [
              {
                amount: {
                  value: amount, // Ensure it's a string
                },
              },
            ],
          });
        }}
        onApprove={(data, actions) => {
          return actions.order.capture().then((details) => {
            onSuccess(details);
          }).catch((error) => {
            console.error("Error capturing order:", error);
            onError(error);
          });
        }}
        onError={(error) => {
          onError(error);
        }}
      />
    </PayPalScriptProvider>
  );
};

export default PaypalButton;
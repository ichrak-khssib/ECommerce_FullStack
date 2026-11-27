
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PaymentForm } from "./PaymentForm";
import { createStripePaymentSecret } from "../../store/actions";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

const stripePromise = stripePublishableKey
  ? loadStripe(stripePublishableKey)
  : null;

export const StripePayment = () => {
  const dispatch = useDispatch();

  const { clientSecret, user, selectedUserCheckoutAddress } =
    useSelector((state) => state.auth);

  const { totalPrice } = useSelector((state) => state.carts);

  useEffect(() => {
    if (!stripePromise) return;

    if (!clientSecret) {
      const sendData = {
        amount: Number(totalPrice) * 100,
        currency: "usd",
        email: user.email,
        name: user.username,
        address: selectedUserCheckoutAddress,
        description: `Order for ${user.email}`,
        metadata: {
          test: "1",
        },
      };

      dispatch(createStripePaymentSecret(sendData));
    }
  }, [
    stripePromise,
    clientSecret,
    totalPrice,
    user,
    selectedUserCheckoutAddress,
    dispatch,
  ]);

  if (!stripePromise) {
    return (
      <p>
        Online payment is temporarily unavailable.
        Stripe configuration is missing.
      </p>
    );
  }

  return (
    <>
      {clientSecret && (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <PaymentForm
            clientSecret={clientSecret}
            totalPrice={totalPrice}
          />
        </Elements>
      )}
    </>
  );
};

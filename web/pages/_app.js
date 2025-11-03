import { CartProvider } from "use-shopping-cart";
import getStripe from "../lib/stripe/getStripe";
import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
  return (
    <CartProvider mode="checkout-session" stripe={getStripe()} currency={"usd"}>
      <Component {...pageProps} />
    </CartProvider>
  );
}

export default MyApp;

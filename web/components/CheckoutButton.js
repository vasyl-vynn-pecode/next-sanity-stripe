import { useShoppingCart } from "use-shopping-cart";
import { useState } from "react";
import getStripe from "../lib/stripe/getStripe";

const CheckoutButton = () => {
  const { cartCount, cartDetails } = useShoppingCart();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!cartCount) return;
    
    setLoading(true);
    
    try {
      // Get cart items and format them for the API
      const cartItems = Object.values(cartDetails || {});
      
      // Create checkout session via API
      const response = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cartDetails: cartDetails,
        }),
      });

      const session = await response.json();

      if (session.error) {
        throw new Error(session.error.message);
      }

      // Redirect to Stripe Checkout
      // Stripe.js v4+ - use the checkout session URL directly
      if (session.url) {
        window.location.href = session.url;
      } else {
        // Fallback for older Stripe API responses
        const stripe = await getStripe();
        const { error } = await stripe.redirectToCheckout({
          sessionId: session.id,
        });

        if (error) {
          console.error("Error redirecting to checkout:", error);
          setLoading(false);
        }
      }
    } catch (err) {
      console.error("Error during checkout:", err);
      setLoading(false);
    }
  };

  return (
    <button onClick={handleCheckout} disabled={!cartCount || loading}>
      {loading ? "Loading..." : `Checkout ${cartCount || 0} Items`}
    </button>
  );
};

export default CheckoutButton;


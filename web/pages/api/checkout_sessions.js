import Stripe from "stripe";
import urlFor from "../../lib/sanity/urlFor";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-11-20.acacia",
});

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      // use-shopping-cart sends items in this format
      const items = req.body.cartDetails 
        ? Object.values(req.body.cartDetails).map((item) => ({
            id: item.id,
            name: item.name,
            description: item.description,
            price: item.price,
            currency: item.currency || "usd",
            quantity: item.quantity,
            image: item.image,
          }))
        : [];
      
      // Validate we have items
      if (!items || items.length === 0) {
        return res.status(400).json({ 
          error: { message: "Cart is empty. Please add items to checkout." } 
        });
      }
      
      const params = {
        payment_method_types: ["card"],
        line_items: items.map((item) => {
          // Handle Sanity image URLs
          let imageUrl = "";
          if (item.image) {
            try {
              // urlFor returns a builder, so we need to call .url() to get the string
              imageUrl = urlFor(item.image).width(500).url();
            } catch (e) {
              // If it's already a string URL, use it directly
              if (typeof item.image === "string") {
                imageUrl = item.image;
              }
            }
          }

          return {
            price_data: {
              currency: item.currency || "usd",
              product_data: {
                name: item.name,
                images: imageUrl ? [imageUrl] : [],
                description: item.description || "",
              },
              unit_amount: item.price,
            },
            quantity: item.quantity,
          };
        }),
        mode: "payment",
        success_url: `${req.headers.origin}/result?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${req.headers.origin}/merch`,
      };

      const checkoutSession = await stripe.checkout.sessions.create(params);

      res.status(200).json(checkoutSession);
    } catch (err) {
      res.status(500).json({ statusCode: 500, message: err.message });
    }
  } else {
    res.setHeader("Allow", "POST");
    res.status(405).end("Method Not Allowed");
  }
}


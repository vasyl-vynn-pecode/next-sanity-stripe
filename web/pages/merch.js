import { client } from "../lib/sanity/client";
import { merchQuery } from "../lib/sanity/merchQuery";
import Products from "../components/Products";

export default function Merch({ products }) {
  // Transform Sanity products to match use-shopping-cart format
  const transformedProducts = products.map((product) => ({
    id: product._id,
    name: product.name,
    description: product.description,
    price: product.price,
    currency: product.currency || "usd",
    image: product.image,
  }));

  return (
    <div>
      <h1>Merch Store</h1>
      <Products products={transformedProducts} />
    </div>
  );
}

export async function getStaticProps() {
  const products = await client.fetch(merchQuery);

  return {
    props: {
      products,
    },
  };
}


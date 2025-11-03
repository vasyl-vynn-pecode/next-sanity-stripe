import groq from "groq";

export const merchQuery = groq`
  *[_type == "merch"] {
    _id,
    name,
    description,
    price,
    currency,
    image,
  }
`;


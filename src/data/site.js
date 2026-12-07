export const site = {
  name: "Varieties Group",
  tagline: "Growing value, together",
  phone: "+234 703 439 9103",
  phoneLink: "tel:+2347034399103",
  whatsapp: "2347034399103",
  email: "", // add the client's email here when you get it
  address: "Nigeria", // add the full address here when you get it
};

export function whatsappLink(productName) {
  const message = productName
    ? `Hello Varieties Group, I would like to order ${productName}. Please share availability and pricing.`
    : "Hello Varieties Group, I would like to speak with your team about your products and services.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
// File: src/data/products.js
// Purpose: Implements the products part of the ShopSphere storefront.

// Define shared data or a lookup used by this module.

const products = [
  {
    id: 1,
    name: "Fire-Boltt Ninja 3 Smartwatch",
    category: "Watches",
    price: 1799,
    oldPrice: 4999,
    rating: 4.5,
    reviews: 1842,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    description:
      "Track your day with a bright display, useful wellness features and a comfortable all-day fit.",
    colors: ["#202033", "#5520d8", "#d9c7aa"],
  },
  {
    id: 2,
    name: "boAt Rockerz 450 Headphones",
    category: "Electronics",
    price: 1499,
    oldPrice: 3990,
    rating: 4.4,
    reviews: 1320,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    description:
      "Wireless over-ear headphones with punchy sound and plush ear cushions.",
    colors: ["#202033", "#5520d8"],
  },
  {
    id: 3,
    name: "Nike Air Max Alpha Shoes",
    category: "Shoes",
    price: 5499,
    oldPrice: 7995,
    rating: 4.7,
    reviews: 946,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    description:
      "Comfortable everyday trainers with supportive cushioning and a bold profile.",
    colors: ["#d93243", "#202033"],
  },
  {
    id: 4,
    name: "Men Solid Hoodie",
    category: "Fashion",
    price: 1299,
    oldPrice: 2499,
    rating: 4.3,
    reviews: 582,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
    description:
      "A soft cotton-blend hoodie with a relaxed fit for cool mornings and easy layering.",
    colors: ["#202033", "#727d85", "#5520d8"],
  },
  {
    id: 5,
    name: "Fastrack Sunglasses",
    category: "Fashion",
    price: 999,
    oldPrice: 1999,
    rating: 4.2,
    reviews: 431,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",
    description:
      "A lightweight classic frame with UV protection and a versatile everyday style.",
    colors: ["#202033", "#8c6344"],
  },
  {
    id: 6,
    name: "Women Handbag",
    category: "Bags",
    price: 1899,
    oldPrice: 3499,
    rating: 4.6,
    reviews: 728,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
    description:
      "A polished, roomy handbag with considered pockets for daily essentials.",
    colors: ["#6b4a3c", "#202033"],
  },
  {
    id: 7,
    name: "Everyday Canvas Tote",
    category: "Bags",
    price: 799,
    oldPrice: 1299,
    rating: 4.5,
    reviews: 124,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
    description: "A sturdy canvas tote for errands, work and weekends.",
  },
  {
    id: 8,
    name: "Ceramic Pour-Over Set",
    category: "Home & Living",
    price: 1599,
    oldPrice: 2299,
    rating: 4.6,
    reviews: 267,
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    description:
      "A handmade ceramic pour-over set for a slower, better cup of coffee.",
  },
  {
    id: 9,
    name: "Daily Glow Skincare Set",
    category: "Beauty",
    price: 1199,
    oldPrice: 1799,
    rating: 4.5,
    reviews: 319,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    description:
      "A gentle daily skincare set made for a simple, nourishing routine.",
  },
  {
    id: 10,
    name: "Minimal Dial Watch",
    category: "Watches",
    price: 4299,
    oldPrice: 5999,
    rating: 4.8,
    reviews: 103,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",
    description:
      "A versatile watch with a clean dial and an easy-to-wear strap.",
  },
  {
    id: 11,
    name: "Linen Weekend Shirt",
    category: "Fashion",
    price: 1899,
    oldPrice: 2799,
    rating: 4.5,
    reviews: 158,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",
    description:
      "A relaxed, breathable linen blend shirt for warm days and easy layering.",
  },
  {
    id: 12,
    name: "Studio Crossbody Bag",
    category: "Bags",
    price: 2199,
    oldPrice: 3199,
    rating: 4.7,
    reviews: 276,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
    description:
      "Keep your essentials close in this compact, thoughtfully organized crossbody.",
  },
  {
    id: 13,
    name: "Classic Everyday Analog Watch",
    category: "Watches",
    price: 2499,
    oldPrice: 3999,
    rating: 4.4,
    reviews: 86,
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85",
    description:
      "A polished everyday timepiece with a clean face and comfortable strap.",
  },
  {
    id: 14,
    name: "Rose Gold Mesh Watch",
    category: "Watches",
    price: 3299,
    oldPrice: 4999,
    rating: 4.6,
    reviews: 112,
    image:
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=85",
    description: "A slim rose-gold watch with a mesh band for a refined look.",
  },
  {
    id: 15,
    name: "Sport Chronograph Watch",
    category: "Watches",
    price: 3899,
    oldPrice: 5499,
    rating: 4.5,
    reviews: 74,
    image:
      "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=900&q=85",
    description:
      "A bold chronograph-inspired watch made for active days and weekends.",
  },
  {
    id: 16,
    name: "Wireless Bluetooth Speaker",
    category: "Electronics",
    price: 2199,
    oldPrice: 3499,
    rating: 4.5,
    reviews: 238,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",
    description:
      "A compact wireless speaker with room-filling sound for home or travel.",
  },
  {
    id: 17,
    name: "Everyday Wireless Earbuds",
    category: "Electronics",
    price: 1799,
    oldPrice: 2999,
    rating: 4.3,
    reviews: 317,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85",
    description:
      "Lightweight true wireless earbuds with a pocket-sized charging case.",
  },
  {
    id: 18,
    name: "Compact Digital Camera",
    category: "Electronics",
    price: 8999,
    oldPrice: 11999,
    rating: 4.6,
    reviews: 91,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
    description:
      "A compact camera for capturing clear photos on trips and special days.",
  },
  {
    id: 19,
    name: "Portable Tablet Stand",
    category: "Electronics",
    price: 999,
    oldPrice: 1599,
    rating: 4.2,
    reviews: 63,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85",
    description:
      "A sturdy adjustable stand that keeps your tablet at a comfortable angle.",
  },
  {
    id: 20,
    name: "Everyday Running Sneakers",
    category: "Shoes",
    price: 2999,
    oldPrice: 4499,
    rating: 4.5,
    reviews: 204,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    description:
      "Lightweight running sneakers with cushioned soles for daily movement.",
  },
  {
    id: 21,
    name: "Classic White Court Shoes",
    category: "Shoes",
    price: 2499,
    oldPrice: 3799,
    rating: 4.4,
    reviews: 176,
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
    description:
      "Versatile low-top court shoes that pair easily with everyday outfits.",
  },
  {
    id: 22,
    name: "Lightweight Trail Sneakers",
    category: "Shoes",
    price: 3599,
    oldPrice: 4999,
    rating: 4.6,
    reviews: 121,
    image:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
    description:
      "Supportive trail-inspired sneakers with a grippy sole and breathable upper.",
  },
  {
    id: 23,
    name: "Minimal Everyday Loafers",
    category: "Shoes",
    price: 2799,
    oldPrice: 3999,
    rating: 4.3,
    reviews: 82,
    image:
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=85",
    description:
      "Easy slip-on loafers with a clean profile for workdays and weekends.",
  },
  {
    id: 24,
    name: "Soft Cotton Crewneck Tee",
    category: "Fashion",
    price: 699,
    oldPrice: 1199,
    rating: 4.3,
    reviews: 139,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
    description:
      "A soft cotton crewneck tee with a comfortable fit for everyday wear.",
  },
  {
    id: 25,
    name: "Relaxed Fit Denim Jacket",
    category: "Fashion",
    price: 2799,
    oldPrice: 4299,
    rating: 4.6,
    reviews: 97,
    image:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=85",
    description:
      "A versatile denim layer with a relaxed fit and classic button front.",
  },
  {
    id: 26,
    name: "Structured Daily Shoulder Bag",
    category: "Bags",
    price: 1699,
    oldPrice: 2799,
    rating: 4.5,
    reviews: 143,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
    description:
      "A structured shoulder bag with space for the essentials you carry daily.",
  },
  {
    id: 27,
    name: "Compact Travel Sling Bag",
    category: "Bags",
    price: 1199,
    oldPrice: 1899,
    rating: 4.4,
    reviews: 88,
    image:
      "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=900&q=85",
    description:
      "A lightweight sling bag to keep travel essentials organized and close.",
  },
  {
    id: 28,
    name: "Soft Knit Cushion Cover Set",
    category: "Home & Living",
    price: 899,
    oldPrice: 1499,
    rating: 4.5,
    reviews: 119,
    image:
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=85",
    description:
      "Textured cushion covers that add a cozy accent to a sofa or reading nook.",
  },
  {
    id: 29,
    name: "Minimal Ceramic Table Vase",
    category: "Home & Living",
    price: 749,
    oldPrice: 1199,
    rating: 4.4,
    reviews: 73,
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85",
    description:
      "A sculptural ceramic vase that brings a simple accent to your space.",
  },
  {
    id: 30,
    name: "Woven Storage Basket",
    category: "Home & Living",
    price: 1299,
    oldPrice: 1999,
    rating: 4.6,
    reviews: 95,
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85",
    description:
      "A woven basket for tidying blankets, toys, and everyday home essentials.",
  },
  {
    id: 31,
    name: "Soft Glow Desk Lamp",
    category: "Home & Living",
    price: 1899,
    oldPrice: 2699,
    rating: 4.5,
    reviews: 67,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    description:
      "A warm, focused desk lamp for reading, working, or winding down at night.",
  },
  {
    id: 32,
    name: "Hydrating Daily Face Serum",
    category: "Beauty",
    price: 699,
    oldPrice: 1099,
    rating: 4.4,
    reviews: 182,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    description:
      "A lightweight hydrating serum for a simple, comfortable skincare routine.",
  },
  {
    id: 33,
    name: "Nourishing Body Care Duo",
    category: "Beauty",
    price: 899,
    oldPrice: 1399,
    rating: 4.5,
    reviews: 127,
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    description:
      "A gentle body care duo that leaves skin feeling soft and refreshed.",
  },
  {
    id: 34,
    name: "Everyday Makeup Brush Set",
    category: "Beauty",
    price: 799,
    oldPrice: 1299,
    rating: 4.3,
    reviews: 94,
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85",
    description:
      "A practical brush set with soft bristles for blending everyday makeup.",
  },
  {
    id: 35,
    name: "Gentle Cleanser and Moisturizer Kit",
    category: "Beauty",
    price: 1099,
    oldPrice: 1599,
    rating: 4.6,
    reviews: 156,
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85",
    description:
      "A gentle two-step skincare kit for a fresh and balanced daily routine.",
  },
];
export default products;

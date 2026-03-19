/* =========================================================
   SANGAM MULTI BRAND — data/collections.js
   Single source of truth for all collection data.
   Exposed as a global: window.SANGAM_DATA
========================================================= */
const SANGAM_DATA = {
  collections: [
    {
      id: "men",
      title: "Men's Collection",
      subtitle: "Discover styles curated for the modern man",
      heroImage: "https://picsum.photos/seed/men-hero/1400/500",
      filters: ["All", "Kurta", "Jeans", "Shirts", "Formals", "Shorts"],
      items: [
        { id:"m1",   name:"Classic Slim Fit Kurta",   brand:"MUFTI",       category:"Kurta",   price:2499, originalPrice:3999,  image:"https://picsum.photos/seed/men-kurta1/480/640",   badge:null },
        { id:"m2",   name:"Slim Fit Denim Jeans",     brand:"LEVIS",       category:"Jeans",   price:3499, originalPrice:4999,  image:"https://picsum.photos/seed/men-jeans1/480/640",   badge:null },
        { id:"m3",   name:"Formal Blazer Set",        brand:"BLACKBERRY",  category:"Formals", price:8999, originalPrice:12999, image:"https://picsum.photos/seed/men-blazer1/480/640",  badge:null },
        { id:"m4",   name:"Printed Casual Shirt",     brand:"MUFTI",       category:"Shirts",  price:1799, originalPrice:2499,  image:"https://picsum.photos/seed/men-shirt1/480/640",   badge:null },
        { id:"m5",   name:"Cargo Shorts",             brand:"WRANGLER",    category:"Shorts",  price:1499, originalPrice:1999,  image:"https://picsum.photos/seed/men-shorts1/480/640",  badge:null },
        { id:"m6",   name:"Indo-Western Kurta Set",   brand:"MANYAVAR",    category:"Kurta",   price:4999, originalPrice:6999,  image:"https://picsum.photos/seed/men-kurta2/480/640",   badge:"New" },
        { id:"m7",   name:"Slim Fit Chinos",          brand:"BLACKBERRY",  category:"Formals", price:2799, originalPrice:3999,  image:"https://picsum.photos/seed/men-chinos1/480/640",  badge:null },
        { id:"m8",   name:"Graphic Tee",              brand:"KILLER",      category:"Shirts",  price:899,  originalPrice:1299,  image:"https://picsum.photos/seed/men-tee1/480/640",     badge:null },
        { id:"m9",   name:"Ethnic Nehru Jacket Set",  brand:"MANYAVAR",    category:"Kurta",   price:5999, originalPrice:8999,  image:"https://picsum.photos/seed/men-nehru1/480/640",   badge:"Bestseller" },
        { id:"m10",  name:"Straight Fit Jeans",       brand:"WRANGLER",    category:"Jeans",   price:2999, originalPrice:4499,  image:"https://picsum.photos/seed/men-jeans2/480/640",   badge:null },
        { id:"m11",  name:"Formal Trousers",          brand:"BLACKBERRY",  category:"Formals", price:2199, originalPrice:3499,  image:"https://picsum.photos/seed/men-trousers1/480/640",badge:null },
        { id:"m12",  name:"Embroidered Kurta",        brand:"MANYAVAR",    category:"Kurta",   price:3499, originalPrice:4999,  image:"https://picsum.photos/seed/men-kurta3/480/640",   badge:null }
      ]
    },
    {
      id: "women",
      title: "Women's Collection",
      subtitle: "Elegance in every thread, grace in every style",
      heroImage: "https://picsum.photos/seed/women-hero/1400/500",
      filters: ["All", "Lehenga", "Salwar Kameez", "Kurtis", "Saree", "Dresses"],
      items: [
        { id:"w1",  name:"Designer Lehenga Choli",     brand:"MANYAVAR", category:"Lehenga",       price:14999, originalPrice:22999, image:"https://picsum.photos/seed/women-lehenga1/480/640", badge:null },
        { id:"w2",  name:"Anarkali Suit",              brand:"SANGAM",   category:"Salwar Kameez", price:5499,  originalPrice:7999,  image:"https://picsum.photos/seed/women-anarkali1/480/640",badge:null },
        { id:"w3",  name:"Printed Kurti",              brand:"SANGAM",   category:"Kurtis",        price:1299,  originalPrice:1999,  image:"https://picsum.photos/seed/women-kurti1/480/640",   badge:null },
        { id:"w4",  name:"Silk Saree",                 brand:"SANGAM",   category:"Saree",         price:8999,  originalPrice:12999, image:"https://picsum.photos/seed/women-saree1/480/640",   badge:null },
        { id:"w5",  name:"Embroidered Salwar Kameez",  brand:"SANGAM",   category:"Salwar Kameez", price:3999,  originalPrice:5999,  image:"https://picsum.photos/seed/women-salwar1/480/640",  badge:null },
        { id:"w6",  name:"Floral Maxi Dress",          brand:"LEVIS",    category:"Dresses",       price:2499,  originalPrice:3499,  image:"https://picsum.photos/seed/women-dress1/480/640",   badge:null },
        { id:"w7",  name:"Party Wear Lehenga",         brand:"MANYAVAR", category:"Lehenga",       price:19999, originalPrice:28999, image:"https://picsum.photos/seed/women-lehenga2/480/640", badge:null },
        { id:"w8",  name:"Casual Kurti Set",           brand:"SANGAM",   category:"Kurtis",        price:1799,  originalPrice:2499,  image:"https://picsum.photos/seed/women-kurti2/480/640",   badge:null },
        { id:"w9",  name:"Georgette Saree",            brand:"SANGAM",   category:"Saree",         price:6499,  originalPrice:9999,  image:"https://picsum.photos/seed/women-saree2/480/640",   badge:null },
        { id:"w10", name:"Straight Cut Salwar",        brand:"SANGAM",   category:"Salwar Kameez", price:2999,  originalPrice:4499,  image:"https://picsum.photos/seed/women-salwar2/480/640",  badge:null },
        { id:"w11", name:"Cotton Kurti",               brand:"SANGAM",   category:"Kurtis",        price:999,   originalPrice:1499,  image:"https://picsum.photos/seed/women-kurti3/480/640",   badge:null },
        { id:"w12", name:"Bridal Lehenga",             brand:"MANYAVAR", category:"Lehenga",       price:35999, originalPrice:49999, image:"https://picsum.photos/seed/women-bridal1/480/640",  badge:"New" }
      ]
    },
    {
      id: "kids",
      title: "Kids' Collection",
      subtitle: "Adorable styles for your little ones",
      heroImage: "https://picsum.photos/seed/kids-hero/1400/500",
      filters: ["All", "Boys", "Girls", "Ethnic", "Western", "Infants"],
      items: [
        { id:"k1",  name:"Boys Kurta Pyjama",     brand:"MANYAVAR", category:"Boys",    price:1499, originalPrice:2199, image:"https://picsum.photos/seed/kids-boy1/480/640",    badge:null },
        { id:"k2",  name:"Girls Lehenga Choli",   brand:"SANGAM",   category:"Girls",   price:2999, originalPrice:4499, image:"https://picsum.photos/seed/kids-girl1/480/640",   badge:null },
        { id:"k3",  name:"Boys Jeans",            brand:"LEVIS",    category:"Boys",    price:1799, originalPrice:2499, image:"https://picsum.photos/seed/kids-jeans1/480/640",  badge:null },
        { id:"k4",  name:"Girls Frock",           brand:"SANGAM",   category:"Girls",   price:1299, originalPrice:1999, image:"https://picsum.photos/seed/kids-frock1/480/640",  badge:null },
        { id:"k5",  name:"Boys Casual Shirt",     brand:"MUFTI",    category:"Boys",    price:899,  originalPrice:1299, image:"https://picsum.photos/seed/kids-shirt1/480/640",  badge:null },
        { id:"k6",  name:"Girls Salwar Kameez",   brand:"SANGAM",   category:"Girls",   price:1599, originalPrice:2299, image:"https://picsum.photos/seed/kids-salwar1/480/640", badge:null },
        { id:"k7",  name:"Boys Ethnic Set",       brand:"MANYAVAR", category:"Ethnic",  price:2499, originalPrice:3499, image:"https://picsum.photos/seed/kids-ethnic1/480/640", badge:null },
        { id:"k8",  name:"Girls Party Dress",     brand:"SANGAM",   category:"Girls",   price:1999, originalPrice:2999, image:"https://picsum.photos/seed/kids-dress1/480/640",  badge:null },
        { id:"k9",  name:"Boys Track Pants",      brand:"KILLER",   category:"Boys",    price:799,  originalPrice:1199, image:"https://picsum.photos/seed/kids-track1/480/640",  badge:null },
        { id:"k10", name:"Girls Kurti",           brand:"SANGAM",   category:"Girls",   price:799,  originalPrice:1199, image:"https://picsum.photos/seed/kids-kurti1/480/640",  badge:null },
        { id:"k11", name:"Infant Romper Set",     brand:"SANGAM",   category:"Infants", price:699,  originalPrice:999,  image:"https://picsum.photos/seed/kids-infant1/480/640", badge:null },
        { id:"k12", name:"Boys Denim Shorts",     brand:"WRANGLER", category:"Western", price:999,  originalPrice:1499, image:"https://picsum.photos/seed/kids-shorts1/480/640", badge:null }
      ]
    },
    {
      id: "wedding",
      title: "Wedding Collection",
      subtitle: "Make your most special day truly unforgettable",
      heroImage: "https://picsum.photos/seed/wedding-hero/1400/500",
      filters: ["All", "Bridal", "Groom", "Lehenga", "Saree", "Kids Wedding"],
      items: [
        { id:"wed1",  name:"Royal Bridal Lehenga",    brand:"MANYAVAR", category:"Bridal",       price:45999, originalPrice:65999, image:"https://picsum.photos/seed/wedding-bridal1/480/640",  badge:"Bestseller" },
        { id:"wed2",  name:"Designer Sherwani",       brand:"MANYAVAR", category:"Groom",        price:22999, originalPrice:32999, image:"https://picsum.photos/seed/wedding-sherwani1/480/640",badge:null },
        { id:"wed3",  name:"Embroidered Lehenga",     brand:"SANGAM",   category:"Lehenga",      price:28999, originalPrice:42999, image:"https://picsum.photos/seed/wedding-lehenga1/480/640", badge:null },
        { id:"wed4",  name:"Silk Banarasi Saree",     brand:"SANGAM",   category:"Saree",        price:18999, originalPrice:26999, image:"https://picsum.photos/seed/wedding-saree1/480/640",   badge:null },
        { id:"wed5",  name:"Groom Kurta Set",         brand:"MANYAVAR", category:"Groom",        price:12999, originalPrice:18999, image:"https://picsum.photos/seed/wedding-groom1/480/640",   badge:null },
        { id:"wed6",  name:"Bridal Anarkali",         brand:"SANGAM",   category:"Bridal",       price:16999, originalPrice:24999, image:"https://picsum.photos/seed/wedding-anarkali1/480/640",badge:null },
        { id:"wed7",  name:"Kids Wedding Sherwani",   brand:"MANYAVAR", category:"Kids Wedding", price:5999,  originalPrice:8999,  image:"https://picsum.photos/seed/wedding-kids1/480/640",    badge:null },
        { id:"wed8",  name:"Wedding Salwar Set",      brand:"SANGAM",   category:"Bridal",       price:8999,  originalPrice:12999, image:"https://picsum.photos/seed/wedding-salwar1/480/640",  badge:null },
        { id:"wed9",  name:"Indo-Western Groom Set",  brand:"MANYAVAR", category:"Groom",        price:19999, originalPrice:28999, image:"https://picsum.photos/seed/wedding-indo1/480/640",    badge:"New" },
        { id:"wed10", name:"Velvet Lehenga",          brand:"SANGAM",   category:"Lehenga",      price:32999, originalPrice:48999, image:"https://picsum.photos/seed/wedding-velvet1/480/640",  badge:null },
        { id:"wed11", name:"Sequin Saree",            brand:"SANGAM",   category:"Saree",        price:14999, originalPrice:21999, image:"https://picsum.photos/seed/wedding-sequin1/480/640",  badge:null },
        { id:"wed12", name:"Pastel Lehenga",          brand:"MANYAVAR", category:"Lehenga",      price:24999, originalPrice:36999, image:"https://picsum.photos/seed/wedding-pastel1/480/640",  badge:null }
      ]
    },
    {
      id: "casual",
      title: "Casual Wear",
      subtitle: "Effortless style for every day",
      heroImage: "https://picsum.photos/seed/casual-hero/1400/500",
      filters: ["All", "T-Shirts", "Jeans", "Shorts", "Shirts", "Dresses"],
      items: [
        { id:"c1",  name:"Classic White Tee",  brand:"LEVIS",      category:"T-Shirts", price:799,  originalPrice:1199, image:"https://picsum.photos/seed/casual-tee1/480/640",    badge:null },
        { id:"c2",  name:"Slim Jeans",         brand:"LEVIS",      category:"Jeans",    price:2999, originalPrice:4499, image:"https://picsum.photos/seed/casual-jeans1/480/640",  badge:null },
        { id:"c3",  name:"Cargo Shorts",       brand:"WRANGLER",   category:"Shorts",   price:1299, originalPrice:1999, image:"https://picsum.photos/seed/casual-shorts1/480/640", badge:null },
        { id:"c4",  name:"Printed Shirt",      brand:"MUFTI",      category:"Shirts",   price:1599, originalPrice:2499, image:"https://picsum.photos/seed/casual-shirt1/480/640",  badge:null },
        { id:"c5",  name:"Casual Kurti",       brand:"SANGAM",     category:"Dresses",  price:999,  originalPrice:1499, image:"https://picsum.photos/seed/casual-kurti1/480/640",  badge:null },
        { id:"c6",  name:"Graphic Tee",        brand:"KILLER",     category:"T-Shirts", price:699,  originalPrice:999,  image:"https://picsum.photos/seed/casual-tee2/480/640",    badge:null },
        { id:"c7",  name:"Slim Chinos",        brand:"BLACKBERRY", category:"Jeans",    price:2499, originalPrice:3499, image:"https://picsum.photos/seed/casual-chinos1/480/640", badge:null },
        { id:"c8",  name:"Summer Dress",       brand:"SANGAM",     category:"Dresses",  price:1799, originalPrice:2499, image:"https://picsum.photos/seed/casual-dress1/480/640",  badge:null },
        { id:"c9",  name:"Hoodie",             brand:"LEVIS",      category:"T-Shirts", price:2199, originalPrice:2999, image:"https://picsum.photos/seed/casual-hoodie1/480/640", badge:null },
        { id:"c10", name:"Denim Jacket",       brand:"WRANGLER",   category:"Shirts",   price:3499, originalPrice:4999, image:"https://picsum.photos/seed/casual-jacket1/480/640", badge:null },
        { id:"c11", name:"Jogger Pants",       brand:"KILLER",     category:"Shorts",   price:1499, originalPrice:1999, image:"https://picsum.photos/seed/casual-jogger1/480/640", badge:null },
        { id:"c12", name:"Linen Shirt",        brand:"MUFTI",      category:"Shirts",   price:1999, originalPrice:2799, image:"https://picsum.photos/seed/casual-linen1/480/640",  badge:null }
      ]
    },
    {
      id: "holidays",
      title: "Holiday Collection",
      subtitle: "Dress for every adventure, every celebration",
      heroImage: "https://picsum.photos/seed/holidays-hero/1400/500",
      filters: ["All", "Ethnic Festive", "Western", "Beachwear", "Co-ords"],
      items: [
        { id:"h1",  name:"Floral Shirt",           brand:"MUFTI",      category:"Western",       price:1799, originalPrice:2499, image:"https://picsum.photos/seed/holiday-shirt1/480/640",    badge:null },
        { id:"h2",  name:"Festive Kurta",          brand:"MANYAVAR",   category:"Ethnic Festive",price:3499, originalPrice:4999, image:"https://picsum.photos/seed/holiday-kurta1/480/640",    badge:null },
        { id:"h3",  name:"Boho Maxi Dress",        brand:"SANGAM",     category:"Western",       price:2199, originalPrice:2999, image:"https://picsum.photos/seed/holiday-dress1/480/640",    badge:null },
        { id:"h4",  name:"Beach Shorts",           brand:"WRANGLER",   category:"Beachwear",     price:1199, originalPrice:1699, image:"https://picsum.photos/seed/holiday-shorts1/480/640",   badge:null },
        { id:"h5",  name:"Linen Co-ord Set",       brand:"MUFTI",      category:"Co-ords",       price:3999, originalPrice:5499, image:"https://picsum.photos/seed/holiday-coord1/480/640",    badge:"New" },
        { id:"h6",  name:"Festive Lehenga",        brand:"SANGAM",     category:"Ethnic Festive",price:9999, originalPrice:14999,image:"https://picsum.photos/seed/holiday-lehenga1/480/640",  badge:null },
        { id:"h7",  name:"Printed Kurta Pants",    brand:"MANYAVAR",   category:"Ethnic Festive",price:4499, originalPrice:6499, image:"https://picsum.photos/seed/holiday-kurta2/480/640",    badge:null },
        { id:"h8",  name:"Floral Jumpsuit",        brand:"SANGAM",     category:"Western",       price:2799, originalPrice:3999, image:"https://picsum.photos/seed/holiday-jumpsuit1/480/640", badge:null },
        { id:"h9",  name:"Ethnic Palazzo Set",     brand:"SANGAM",     category:"Ethnic Festive",price:2499, originalPrice:3499, image:"https://picsum.photos/seed/holiday-palazzo1/480/640",  badge:null },
        { id:"h10", name:"Casual Blazer",          brand:"BLACKBERRY", category:"Western",       price:5999, originalPrice:8499, image:"https://picsum.photos/seed/holiday-blazer1/480/640",   badge:null },
        { id:"h11", name:"Dhoti Kurta Set",        brand:"MANYAVAR",   category:"Ethnic Festive",price:5499, originalPrice:7999, image:"https://picsum.photos/seed/holiday-dhoti1/480/640",    badge:null },
        { id:"h12", name:"Printed Co-ord Set",     brand:"KILLER",     category:"Co-ords",       price:2999, originalPrice:3999, image:"https://picsum.photos/seed/holiday-coord2/480/640",    badge:null }
      ]
    }
  ]
};

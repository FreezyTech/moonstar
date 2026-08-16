
"use client";

import Image from "next/image";

const sections = [
  {
    title: "Pasta",
    image: "/images/Dining/pasta.jpg",
    items: [
      { name: "Pasta (White Sauce)", price: 460 },
      { name: "Pasta (Red Sauce)", price: 495 },
    ],
  },
  {
    title: "Pizza",
    image: "/images/Dining/pizza.jpg",
    items: [
      { name: "Mushroom Pizza", price: 490 },
      { name: "Olive Pizza", price: 545 },
      { name: "Chicken Pizza", price: 650 },
      { name: "Mix Pizza", price: 690 },
      { name: "Cheese (Extra)", price: 90 },
      { name: "Chicken (Extra)", price: 90 },
      { name: "Salami (Extra)", price: 90 },
    ],
  },
  {
    title: "Moon Star Special",
    image: "/images/Dining/moonstar-special.jpg",
    items: [
      { name: "Chicken Kurkure", price: 515 },
      { name: "Dragon Chicken", price: 495 },
      { name: "Chicken Nuggets", price: 390 },
      { name: "Buffalo Wings", price: 495 },
      { name: "Darjeeling Chicken Mo:Mo", price: 380 },
      { name: "Thakali Khana Set", price: 550 },
    ],
  },
  {
  title: "Moon Star Special Khaja Set",
  image: "/images/Dining/khaja-set.jpg",
  items: [
       { name: "Veg Khana Set", price: 310 },
    { name: "Paneer Khana Set", price: 430 },
    { name: "Chicken Khana Set", price: 390 },
    { name: "Fish Khana Set", price: 390 },
    { name: "Buff Khana Set", price: 380 },
    { name: "Pork Khana Set", price: 390 },
    { name: "Mutton Khana Set", price: 480 }

  ]
},

{
    title: "Hot Beverages",
    image: "/images/Dining/hot-beverages.jpg",
    items: [
      { name: "Black Tea", price: 45 },
      { name: "Black Coffee", price: 80 },  
       { name: "Milk Tea", price: 70 },
      { name: "Milk Coffee", price: 90 },
      { name: "Milk ", price: 110 },
      { name: "Hot Lemon", price: 105 },
      { name: "Hot Lemon with Honey", price: 120 },
    ],
},
{
    title: "Eggs Omelette & Toast",
    image: "/images/Dining/eggs-omelette.jpg",
    items: [
      { name: "Plain Omelette/Boiled Egg", price: 120 },
      { name: "Masala Omelette", price: 130 },
      { name: "Plain Toast", price: 120 },
      { name: "Cheese Toast", price: 130 },
      { name: "French Toast", price: 185 },
    ],

},
{
    title: "Breakfast",
    image: "/images/Dining/breakfast.jpg",
    items: [
      { name: "Simple Breakfast ", price: 295},
      { name: "American Breakfast", price: 495 },
    ], 
},

{
    title: "Sausage",
    image: "/images/Dining/sausage.jpg",
    items: [
      { name: "Chicken Sausage & 3 Pcs", price: 280 },
      { name: "Buff Sausage & 3 Pcs", price: 275},
      { name: "Chicken Chilly Sausage", price: 295 },
      { name: "Buff Chilly Sausage", price: 290 },
    ],

},

{
  title: "Soups",
  image: "/images/Dining/soups.jpg",
  items: [
    { name: "Veg Soup (Small/Medium/Large)", price: "170 / 210 / 195" },
    { name: "Mushroom Soup (Small/Large)", price: "175 / 195" },
    { name: "Chicken Soup (Small/Medium/Large)", price: "220 / 195 / 255" }
  ]
},
{
 title: " clear Soups",
    image: "/images/Dining/soups.jpg",
    items: [
      { name: "Veg Soup", price: 160 },
      { name: "Chicken Soup", price: 190 },
      { name: "Buff Soup", price:  185 },
      { name: "Mix Soup", price:  210 },
    ],
},
{
title: "Thukpa",
image: "/images/Dining/Thukpa.jpg",
  items: [
      { name: "Veg Thukpa", price: 185 },
      { name: "Egg Thukpa", price:  230 },
      { name: "Chicken Thukpa", price: 240 },
      { name: "Buff Thukpa", price:  230 },
{ name: "Mix Thukpa", price:  270 },
    ],
},

 {
    title: "Sandwich & Burger",
    image: "/images/Dining/sandwich-burger.jpg",
    items: [
      { name: "Veg Sandwich", price: 180 },
      { name: "Egg Sandwich", price: 195 },
      { name: "Chicken Sandwich", price: 220 },
      { name: "Cheese Sandwich", price: 245 },
      { name: "Club Sandwich", price: 295 },
      { name: "Veg Burger", price: 195 },
      { name: "Chicken Burger", price: 245 }
    ]
  },
  {
  title: "Momo",
  image: "/images/Dining/momo.jpg",
  items: [
    { name: "Veg Momo (Steam)", price: 145 },
    { name: "Veg Momo (Fried)", price: 165 },
    { name: "Veg Momo (Kothey)", price: 170 },
    { name: "Veg Momo (Chili)", price: 195 },
    { name: "Veg Momo (Sadeko)", price: 195 },

    { name: "Buff Momo (Steam)", price: 185 },
    { name: "Buff Momo (Fried)", price: 195 },
    { name: "Buff Momo (Kothey)", price: 195 },
    { name: "Buff Momo (Chili)", price: 220 },
    { name: "Buff Momo (Sadeko)", price: 230 },

    { name: "Chicken Momo (Steam)", price: 195 },
    { name: "Chicken Momo (Fried)", price: 220 },
    { name: "Chicken Momo (Kothey)", price: 220 },
    { name: "Chicken Momo (Chili)", price: 240 },
    { name: "Chicken Momo (Sadeko)", price: 245 }
  ]
},
{
  title: "Chowmein & Chopsy",
  image: "/images/Dining/chowmein-chopsy.jpg",
  items: [
    { name: "Chowmein (Veg)", price: 165 },
    { name: "Chowmein (Egg)", price: 195 },
    { name: "Chowmein (Buff)", price: 220 },
    { name: "Chowmein (Chicken)", price: 235 },
    { name: "Chowmein (Mixed)", price: 245 },

    { name: "Kema Noodles (Veg)", price: 185 },
    { name: "Kema Noodles (Egg)", price: 215 },
    { name: "Kema Noodles (Buff)", price: 255 },
    { name: "Kema Noodles (Chicken)", price: 265 },
    { name: "Kema Noodles (Mixed)", price: 285 },

    { name: "American Chopsy (Veg)", price: 330 },

    { name: "Chinese Chopsy (Veg)", price: 295 }
  ]
},
  {
title: "Chicken Items",
  image: "/images/Dining/chicken-items.jpg",
  items: [
    { name: "Grilled Chicken", price: 445 },
    { name: "Mongolian Chicken", price: 310 },
    { name: "Chicken Chilly with Bone", price: 295 },
    { name: "Chicken Chilly Boneless", price: 330 },
    { name: "Thimi Chicken", price: 395 },
    { name: "Chicken Chhoila", price: 315 },
    { name: "Chicken Sekuwa", price: 285 },
    { name: "Chicken Pakoda", price: 290 },
    { name: "Chicken Sadeko", price: 295 },
    { name: "Chicken Sausage", price: 295 },
    { name: "Chicken Spicy Wings", price: 330 },
    { name: "Chicken Lolly", price: 310 },
    { name: "Chicken Nangra", price: 245 },
    { name: "Crispy Chicken", price: 295 },
    { name: "Chicken Tass Set", price: 395 },
    { name: "Chicken Cutlet", price: 395 },
    { name: "Chicken Roast", price: 350 }
  ]
  },
  {
    title: "Salad",
    image: "/images/Dining/salad.jpg",
    items: [
      { name: "Nepali Style (Green Salad)", price: 190 },
      { name: "Fruit Salad (with custard)", price: 320 },
      { name: "Fruit Salad (with ice cream)", price: 390 }
    ]
  },
  {
    title: "Curry",
    image: "/images/Dining/curry.jpg",
    items: [
      { name: "Mixed Veg Curry", price: 190 },
      { name: "Chicken Curry", price: 285 },
      { name: "Chicken Butter Masala", price: 330 },
      { name: "Chicken Malasa", price: 285 },
      { name: "Chicken Butter Makhani", price: 330 },
      { name: "Buff Curry", price: 240 },
      { name: "Fish Curry", price: 260 },
      { name: "Mutton Curry", price: 395 },
      { name: "Mutton Butter Masala", price: 245 },
      { name: "Paneer Butter Masala", price: 260 },
      { name: "Paneer Tikka Masala", price: 245 }
    ]
  },

  {
    title: "Rice, Pulao & Biryani",
    image: "/images/Dining/rice-biryani.jpg",
    items: [
      { name: "Plain Rice", price: "130 / 150" },
      { name: "Jeera Rice", price: "130 / 150" },
      { name: "Red (Tawa)", price: "275 / 195" },
      { name: "Veg Biryani", price: "275 / 195" },
      { name: "Veg Fried Rice", price: "275 / 195" },
      { name: "Chicken Biryani", price: "365 / 275" },
      { name: "Chicken Fried Rice", price: "365 / 275" },
      { name: "Mutton Biryani", price: 460 },
      { name: "Mixed Fried Rice", price: 290 }
    ]
  },

  {
    title: "Sizzler",
    image: "/images/Dining/sizzler.jpg",
    items: [
      { name: "Veg Sizzler", price: 390 },
      { name: "Chicken Sizzler", price: 460 },
      { name: "Fish Sizzler", price: 485 }
    ]
  },

  {
    title: "Veg Snacks",
    image: "/images/Dining/veg-snacks.jpg",
    items: [
      { name: "Crispy Potato", price: 195 },
      { name: "French Fry", price: 185 },
      { name: "Mushroom Chilly/Fried", price: "260 / 245" },
      { name: "Golden Fried Potato", price: 190 },
      { name: "Cheese Ball", price: 320 },
      { name: "Papad (Dry/Fry/Masala)", price: "110 / 120 / 160" },
      { name: "Aaloo (Sadeko/Jeera)", price: "195 / 220" },
      { name: "Thimi Aaloo", price: 159 },
      { name: "Sweet Corn", price: 280 },
      { name: "Mushroom Aaloo", price: 295 },
      { name: "Peanut/Bhatmash Sadeko", price: 295 },
      { name: "Wai Wai Sadeko/Soup", price: "160 / 190" },
      { name: "Plain Peanut Bhatmash", price: 180 },
      { name: "Chips Chilly", price: 180 },
      { name: "Onion Pakoda", price: 185 },
      { name: "Veg Pakoda", price: 180 },
      { name: "Mix Veg Boiled", price: 290 },
      { name: "Paneer Pakoda", price: 290 },
      { name: "Paneer Chilly", price: 285 },
      { name: "Paneer Fried", price: 290 },
      { name: "Kaaju", price: 390 }
    ]
  },




{
 title: "Mutton Items",
  image: "/images/Dining/mutton-items.jpg",
  items: [
     { name: "Mutton Sekuwa", price: 420 },
    { name: "Mutton Chhoila", price: 420 },
    { name: "Mutton Chilly", price: 430 },
    { name: "Mutton Sadeko", price: 410 },
    { name: "Mutton Fried", price: 405 },
    { name: "Mutton Butter", price: 345 },
    { name: "Mutton Tass Set", price: 445 }

  ]
},
{
title: "Fish Items",
  image: "/images/Dining/fish-items.jpg",
  items: [
    { name: "Fish Finger (8 Pcs)", price: 390 },
    { name: "Fish Fried", price: 320 }
  ]
},
{
  title: "Buff Items",
  image: "/images/Dining/Buff Items.jpg",
  items: [
    { name: "Buff Sekuwa", price: 295 },
    { name: "Buff Chhoila", price: 295 },
    { name: "Buff Chilly", price: 310 },
    { name: "Buff Sukuti Sadeko", price: 310 },
    { name: "Buff Fried", price: 270 }
  ]
},
{
  title: "Pork Items",
  image: "/images/Dining/pork-items.jpg",
  items: [
    { name: "Pork Fried", price: 320 },
    { name: "Pork Sekuwa", price: 325 },
    { name: "Pork Chilly", price: 335 },
    { name: "Pork Boiled", price: 325 },
    { name: "Pork Sadeko", price: 330 }
  ]
},
{
 title: "Non Veg Platter",
  image: "/images/Dining/non-veg-platter.jpg",
  items: [
    {
      name: "Chicken Chilly, Chicken Sadeko, Sausage, Chicken Fried (Served with Fruit & Salad)",
      price: 1100
    }
  ]
},
{
  title: "Whisky & Scotch",
  image: "/images/Dining/whisky-scotch.jpg",
  items: [
    { name: "Old Durbar (30ml)", price: 320 },
    { name: "Old Durbar (60ml)", price: 435 },
    { name: "Old Durbar (90ml)", price: 520 },
    { name: "Old Durbar (180ml)", price: 1140 },
    { name: "Old Durbar (375ml)", price: 2210 },
    { name: "Old Durbar (750ml)", price: 4190 },

    { name: "Black Chimney (30ml)", price: 360 },
    { name: "Black Chimney (60ml)", price: 580 },
    { name: "Black Chimney (90ml)", price: 795 },
    { name: "Black Chimney (180ml)", price: 1545 },
    { name: "Black Chimney (375ml)", price: 2890 },
    { name: "Black Chimney (750ml)", price: 5390 },

    { name: "Signature Premium (30ml)", price: 210 },
    { name: "Signature Premium (60ml)", price: 365 },
    { name: "Signature Premium (90ml)", price: 495 },
    { name: "Signature Premium (180ml)", price: 990 },
    { name: "Signature Premium (375ml)", price: 1990 },
    { name: "Signature Premium (750ml)", price: 3750 },

    { name: "Signature Rare (30ml)", price: 210 },
    { name: "Signature Rare (60ml)", price: 330 },
    { name: "Signature Rare (90ml)", price: 480 },
    { name: "Signature Rare (180ml)", price: 940 },
    { name: "Signature Rare (375ml)", price: 1760 },
    { name: "Signature Rare (750ml)", price: 3420 },

    { name: "Gurkhas & Guns (30ml)", price: 245 },
    { name: "Gurkhas & Guns (60ml)", price: 490 },
    { name: "Gurkhas & Guns (90ml)", price: 620 },
    { name: "Gurkhas & Guns (180ml)", price: 1190 },
    { name: "Gurkhas & Guns (375ml)", price: 2230 },
    { name: "Gurkhas & Guns (750ml)", price: 4300 }
  ]
},

{
  title: "Vodka & Rum",
  image: "/images/Dining/vodka-rum.jpg",
  items: [
    { name: "8848 Vodka (30ml)", price: 265 },
    { name: "8848 Vodka (60ml)", price: 395 },
    { name: "8848 Vodka (90ml)", price: 520 },
    { name: "8848 Vodka (180ml)", price: 930 },
    { name: "8848 Vodka (375ml)", price: 1790 },
    { name: "8848 Vodka (750ml)", price: 3290 },

    { name: "Ruslan Vodka (30ml)", price: 240 },
    { name: "Ruslan Vodka (60ml)", price: 365 },
    { name: "Ruslan Vodka (90ml)", price: 490 },
    { name: "Ruslan Vodka (180ml)", price: 865 },
    { name: "Ruslan Vodka (375ml)", price: 1620 },
    { name: "Ruslan Vodka (750ml)", price: 3190 },

    { name: "Khukuri Rum (30ml)", price: 280 },
    { name: "Khukuri Rum (60ml)", price: 420 },
    { name: "Khukuri Rum (90ml)", price: 520 },
    { name: "Khukuri Rum (180ml)", price: 930 },
    { name: "Khukuri Rum (375ml)", price: 1790 },
    { name: "Khukuri Rum (750ml)", price: 3290 }
  ]
},

{
  title: "Premium Spirits",
  image: "/images/Dining/premium-spirits.jpg",
  items: [
    { name: "Double Black (30ml)", price: 450 },
    { name: "Double Black (60ml)", price: 835 },
    { name: "Double Black (90ml)", price: 1290 },
    { name: "Double Black (180ml)", price: 2480 },
    { name: "Double Black (375ml)", price: 6660 },
    { name: "Double Black (1000ml)", price: 12890 },

    { name: "Black Label (30ml)", price: 410 },
    { name: "Black Label (60ml)", price: 790 },
    { name: "Black Label (90ml)", price: 1220 },
    { name: "Black Label (180ml)", price: 2390 },
    { name: "Black Label (375ml)", price: 5990 },
    { name: "Black Label (1000ml)", price: 11490 },

    { name: "Chivas Regal (30ml)", price: 410 },
    { name: "Chivas Regal (60ml)", price: 790 },
    { name: "Chivas Regal (90ml)", price: 1220 },
    { name: "Chivas Regal (180ml)", price: 2390 },
    { name: "Chivas Regal (375ml)", price: 5990 },
    { name: "Chivas Regal (1000ml)", price: 11490 },

    { name: "Jack Daniels (30ml)", price: 390 },
    { name: "Jack Daniels (60ml)", price: 745 },
    { name: "Jack Daniels (90ml)", price: 1170 },
    { name: "Jack Daniels (180ml)", price: 2190 },
    { name: "Jack Daniels (375ml)", price: 5990 },
    { name: "Jack Daniels (1000ml)", price: 10990 },

    { name: "Red Label (30ml)", price: 350 },
    { name: "Red Label (60ml)", price: 690 },
    { name: "Red Label (90ml)", price: 1020 },
    { name: "Red Label (180ml)", price: 1990 },
    { name: "Red Label (375ml)", price: 4790 },
    { name: "Red Label (1000ml)", price: 9920 },

    { name: "Absolute Vodka (30ml)", price: 310 },
    { name: "Absolute Vodka (60ml)", price: 565 },
    { name: "Absolute Vodka (90ml)", price: 890 },
    { name: "Absolute Vodka (180ml)", price: 1720 },
    { name: "Absolute Vodka (375ml)", price: 4590 },
    { name: "Absolute Vodka (1000ml)", price: 8790 }
  ]
},
  {
    title: "Refreshing Drinks",
    image: "/images/Dining/drinks.jpg",
    items: [
      { name: "Mineral Water", price: 40 },
      { name: "Soft Drinks", price: 90 },
      { name: "Soft Drinks Lemonade", price: 95 },
      { name: "Fresh Lemon Soda", price: 95 },
      { name: "Banana Lassi", price: 165 },
      { name: "Sweet Lassi", price: 130 },
      { name: "Real Juice 1 Ltr", price: 490 },
      { name: "Real Juice 1 Glass", price: 140 },
      { name: "Hot Chocolate", price: 195 },
    ],
  },
   {
    title: "Hookah & Smoking",
    image: "/images/Dining/hookah.jpg",
    items: [
      { name: "Shisha Ice", price: 25 },
      { name: "Surya", price: 30 },
      { name: "Hookah", price: 400 },
      { name: "Hookah Coal", price: 40 }
    ]
  },

  {
    title: "Snacks & Chocolate",
    image: "/images/Dining/snacks.jpg",
    items: [
      { name: "Dairy Milk", price: 110 },
      { name: "Snickers", price: 220 },
      { name: "Lays", price: 110 },
      { name: "Kurkure", price: 110 }
    ]
  },

  {
    title: "Beer",
    image: "/images/Dining/beer.jpg",
    items: [
      { name: "Gorkha (Bottle/Can)", price: 520 },
      { name: "Tuborg (Bottle/Can)", price: "690 / 520" },
      { name: "Carlsberg (Bottle/Can)", price: "645 / 465" },
      { name: "Nepal Ice", price: 520 },
      { name: "Barahsinghe", price: 490 },
      { name: "Budweiser", price: 645 },
      { name: "Somersby", price: 290 }
    ]
  },

  {
    title: "Wine",
    image: "/images/Dining/wine.jpg",
    items: [
      { name: "JP Chenet Wine", price: 2840 },
      { name: "Rooftop Wine", price: 2290 },
      { name: "Table Wine Black", price: 1990 },
      { name: "Nepal Wine Black", price: 1250 }
    ]
  },
  {
    title: "Energy Drinks",
    image: "/images/Dining/energy-drink.jpg",
    items: [
      { name: "Fruits Jems", price: 219 },
      { name: "Fresh Juice", price: 190 },
      { name: "Badam Drinks", price: 195 },
      { name: "Red Bull Thai", price: 220 },
      { name: "Red Bull Xtreme", price: 245 },
      { name: "Red Bull Austria", price: 390 },
    ],
  },
];
export default function Dining() {
  return (
    <div className="bg-[#320202] text-white">
      {/* MENU SECTION */}
      <section
        className="pt-28 pb-10 px-3 sm:pt-32 sm:pb-16 sm:px-4"
        style={{
          backgroundImage: "url('/images/wood-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-serif mb-8 sm:mb-12">
          Our Menu
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {sections.map((section, index) => (
            <div
              key={index}
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-[#c58a57]/20 bg-[#1a0101] shadow-xl hover:shadow-[0_0_30px_rgba(197,138,87,0.25)] transition-shadow duration-500"
            >
              {/* IMAGE */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={section.image}
                  alt={section.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  priority={index < 3}
                />
                {/* gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                {/* title badge on image */}
                <h3 className="absolute bottom-4 left-4 right-4 text-xl font-serif text-white drop-shadow-lg leading-tight">
                  {section.title}
                </h3>
                {/* gold accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#c58a57] to-transparent" />
              </div>

              {/* MENU ITEMS */}
              <div className="flex-1 flex flex-col p-4">
                <div className="flex-1 max-h-[220px] sm:max-h-[260px] overflow-y-auto pr-1 space-y-1 custom-scroll">
                  {section.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-start gap-3 py-2 border-b border-white/5 hover:border-[#c58a57]/30 transition-colors"
                    >
                      <span className="text-sm text-gray-300 leading-snug">{item.name}</span>
                      <span className="text-sm font-semibold text-[#c58a57] whitespace-nowrap">
                        Rs. {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

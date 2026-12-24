// All site copy lives here so an Arabic (RTL) version can be added later.
// TODO markers = values still to be confirmed before launch.

export const content = {
  brand: "Tada",
  launchMonth: "TODO_MONTH", // TODO: confirm launch month
  launchYear: "2027",
  email: "rstanwar2345@gmail.com", // TODO: confirm contact email + domain
  tradeLicence: "TODO_TRADE_LICENCE", // TODO: trade licence number
  careersLink: "mailto:rstanwar2345@gmail.com?subject=Tada%20careers", // TODO: confirm careers link
  social: {
    instagram: "https://instagram.com/", // TODO: handle
    linkedin: "https://linkedin.com/", // TODO: handle
    tiktok: "https://tiktok.com/", // TODO: handle
  },
  // TODO: replace with the confirmed 3-5 launch pod areas
  areas: ["Business Bay", "JLT", "Dubai Marina", "Downtown", "JVC"],
  ticker: ["Business Bay", "Downtown", "Dubai Marina", "JLT", "JVC", "Al Barsha", "Hot in ten"],
  nav: [
    { label: "How it works", href: "#how" },
    { label: "Kitchens", href: "#kitchens" },
    { label: "Careers", href: "#careers" },
  ],
  hero: {
    sub: "Tada cooks every meal in its own kitchens, less than 1 km from your building. A rider is already waiting while it cooks.",
    headline: "Hot food at your lobby in 10 minutes.",
  },
  gap: {
    label: "Why Tada",
    headline: "Dubai already gets groceries in minutes. Dinner still waits.",
    body: "Milk, water and chargers reach most Dubai towers in about fifteen minutes now. But a hot meal still waits on a restaurant across town, a queue at the counter, and a ride through traffic. We think dinner deserves the same speed as detergent.",
    stats: [
      { n: "1 km", t: "the furthest any Tada meal travels" },
      { n: "~5 min", t: "to cook, on our own line" },
      { n: "~5 min", t: "to ride, to your ground floor" },
    ],
  },
  beats: [
    "The food was good. It just arrived lukewarm.",
    "It took ages, and three “your rider is nearby” notifications.",
    "So we moved the kitchen to your neighbourhood.",
  ],
  launching: { label: "Launching first in", line: "One kitchen per 1 km circle. If your tower is inside a circle, you’re in." },
  how: {
    headline: "Ten minutes, start to lobby.",
    steps: [
      { time: "0:00", title: "You order", body: "We check your building is inside a Tada circle and that everything you picked is in stock at that kitchen. If we can’t make ten, we tell you before you pay." },
      { time: "0:10", title: "The line starts", body: "Every station cooks its part at the same time. A rider is assigned the same second." },
      { time: "5:00", title: "Sealed and handed over", body: "Packed, checked, tamper-sealed. The rider is already at the door." },
      { time: "10:00", title: "Ta-da, at your lobby", body: "You get a ping when your food reaches the ground floor." },
    ],
    small: "Ten minutes counts to your building’s ground floor. The lift’s on you.",
  },
  pillars: [
    { fig: "pod", title: "Neighbourhood kitchens", body: "Small Tada kitchens tucked inside dense neighbourhoods. No dining room, no walk-ins, just a cook line and a door for riders." },
    { fig: "tech", title: "Our own kitchen tech", body: "One system links your order, our cooking stations and your rider, so everything moves in seconds, not minutes." },
    { fig: "prep", title: "Prepped fresh every morning", body: "One central prep kitchen washes, cuts and marinates everything daily, so every Tada kitchen tastes the same. Not frozen." },
    { fig: "rider", title: "Riders already waiting", body: "Riders wait at our kitchen, not across the city. The ride is short and the same length every time." },
  ],
  promise: {
    headline: "One promise. We’d rather say no than be late.",
    bullets: [
      "Outside a circle? We won’t take the order. No “45–60 min” surprises.",
      "Sold out at your kitchen? It disappears from your menu before you can add it.",
      "Kitchen too busy? We show you the real time first, or pause, instead of breaking the promise quietly.",
    ],
  },
  menu: {
    headline: "Built to cook in five and travel in five.",
    body: "Every dish passes three tests: it cooks in about five minutes, it’s still hot and crisp at your lobby, and it shares fresh ingredients with the rest of the menu.",
    // TODO: confirm launch dishes + prices; replace sample photos with Tada's own food shots; add Beef when ready
    tiles: [
      { key: "bowls", name: "Bowls", img: "/menu/bowl.jpg", alt: "A grilled chicken bowl with rice, beans, guacamole, salsa and corn", line: "A hot protein, rice or greens, one sauce. Built in minutes." },
      { key: "shawarma", name: "Shawarma", img: "/menu/shawarma.jpg", alt: "A grilled shawarma roll filled with sliced meat, lettuce and tomato", line: "Wrapped to order and still warm when it reaches your lobby." },
      { key: "biryani", name: "Biryani", img: "/menu/biryani.jpg", alt: "A bowl of biryani rice topped with grilled chicken pieces", line: "Fragrant rice, packed to arrive hot." },
      { key: "smoothies", name: "Smoothies", img: "/menu/smoothie.jpg", alt: "A tall glass of pink smoothie beside pears and almonds", line: "Blended to order and sealed for the ride." },
    ],
    // TODO: write "100% halal" only once confirmed
  },
  waitlist: {
    headline: "Get Tada first.",
    sub: "We’re opening kitchen by kitchen. Tell us where you live or work and we’ll ping you the day your circle goes live. [TODO: confirm first-order offer]",
    button: "Save my spot",
    note: "We’ll only message you about Tada. No spam, no sharing.",
    elsewhere: "Somewhere else in Dubai",
  },
  careers: {
    headline: "Help us build Dubai’s fastest kitchens.",
    roles: ["Kitchen pod lead", "Station operator", "Prep kitchen cook", "Food safety lead", "Growth & community (Dubai)"],
    line: "Riders join through our fleet partner. [TODO: partner name, if public]",
  },
  faq: [
    { q: "Where does Tada deliver?", a: "Inside a 1 km circle around each Tada kitchen. We’re opening first in {areas}. Join the waitlist to hear when yours opens." },
    { q: "Is it really 10 minutes?", a: "That’s the promise we design around: about five minutes to cook and five to ride, timed to your building’s ground floor. If we can’t make it, we tell you before you order." },
    { q: "Why the ground floor?", a: "Lift and lobby times in Dubai towers vary a lot. We stop our clock where we control it, and ping you the moment your food arrives." },
    { q: "Who cooks the food?", a: "We do. Every dish is cooked in Tada’s own kitchens, from ingredients we prep fresh every morning. No restaurants, no frozen meals." },
    { q: "How much is delivery?", a: "TODO: confirm delivery fee / free-above amount." },
    { q: "How do I pay?", a: "TODO: confirm payment methods (card, Apple Pay, Google Pay, cash on delivery?)." },
    { q: "What are the opening hours?", a: "TODO: confirm opening hours." },
    { q: "Is the food halal?", a: "TODO: confirm before publishing." },
  ],
  footerEgg: "Karak should arrive before the meeting starts, not after it ends.",
};

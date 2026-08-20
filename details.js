// All The Product Details
const details = {
  "ethiopian-yirgacheffe": {
    name: "Ethiopian Yirgacheffe",
    text: "Sourced from the highlands of Ethiopia, Ethiopian Yirgacheffe is a coffee connoisseur's delight. This single-origin coffee boasts a captivating floral aroma, complemented by bright citrus flavors and a delicate honey-like sweetness. Known for its clean and vibrant profile, it shines when brewed using pour-over methods that accentuate its subtleties.",
    list: [
      "Tasting notes include jasmine, bergamot, and a hint of lemon zest.",
      "Recommended brewing method: pour-over.",
    ],
    type: "coffees",
  },
  "colombian-supremo": {
    name: "Colombian Supremo",
    text: "From the lush coffee-growing regions of Colombia comes Colombian Supremo, celebrated for its smooth and full-bodied character. This coffee offers nutty undertones balanced by a sweet chocolate finish, making it a comforting choice for any time of day. The medium acidity enhances its richness without overpowering.",
    list: [
      "Tasting notes include hazelnut, milk chocolate, and caramel.",
      "Recommended brewing method: drip coffee.",
    ],
    type: "coffees",
  },
  "bb-house-blend": {
    name: "Bean Boutique’s House Blend",
    text: "Crafted to perfection, our signature House Blend is a harmonious mix of beans from different origins, roasted to a medium profile. This blend combines caramel sweetness, subtle fruity undertones, and a velvety texture, making it versatile for a variety of brewing styles. Its balanced flavor profile makes it especially delightful in espresso-based drinks.",
    list: [
      "Tasting notes include toffee, stone fruit, and a hint of cocoa.",
      "Recommended brewing method: espresso.",
    ],
    type: "coffees",
  },
  "guatemalan-antigua": {
    name: "Guatemalan Antigua",
    text: "Grown in the rich volcanic soils of Antigua, Guatemala, this coffee is a testament to its unique terroir. It features a velvety body, a vibrant acidity, and a rich cocoa flavor with a clean, crisp finish. Ideal for those who enjoy a balanced cup, this coffee pairs wonderfully with the French press method, which enhances its depth and clarity.",
    list: [
      "Tasting notes include dark chocolate, citrus, and toasted almond.",
      "Recommended brewing method: French press.",
    ],
    type: "coffees",
  },
  "sumatra-mandheling": {
    name: "Sumatra Mandheling",
    text: "Originating from the Indonesian island of Sumatra, Mandheling coffee is prized for its full-bodied richness and earthy flavor. With low acidity and herbal undertones, this coffee delivers a bold, smooth experience. Its unique profile makes it a favorite for espresso and cold brew enthusiasts.",
    list: [
      "Tasting notes include cedar, tobacco, and dark chocolate.",
      "Recommended brewing methods: espresso or cold brew.",
    ],
    type: "coffees",
  },
  "espresso-machine": {
    name: "Espresso Machine",
    text: "Compact, user-friendly machines with advanced features like customizable pressure settings and built-in grinders. Perfect for creating cafe-quality espresso at home.",
    list: [
      "Fill the water reservoir and turn on the machine to preheat.",
      "Grind fresh coffee beans to a fine consistency.",
      "Place the ground coffee into the portafilter and tamp evenly.",
      "Lock the portafilter in place and press the brew button.",
      "Clean the portafilter and machine after use.",
    ],
    type: "equipment",
  },
  "french-press": {
    name: "French Press",
    text: "Elegant and durable French presses crafted from stainless steel or heat-resistant glass. Features include double-wall insulation for keeping coffee hot and ergonomic handles for easy pouring.",
    list: [
      "Add coarsely ground coffee to the French press.",
      "Pour hot water (just below boiling) over the coffee grounds.",
      "Stir gently and place the lid on with the plunger pulled up.",
      "Let the coffee steep for 4 minutes.",
      "Slowly press the plunger down and serve immediately.",
    ],
    type: "equipment",
  },
  "pour-over-kits": {
    name: "Pour-Over Kits",
    text: "Complete kits featuring ceramic or stainless steel drippers, reusable filters, and precision scales. Designed for precise brewing to bring out the nuanced flavors of your coffee.",
    list: [
      "Place the dripper on top of your coffee mug or carafe.",
      "Insert a filter and rinse it with hot water to remove paper taste.",
      "Add freshly ground coffee and level the grounds.",
      "Pour hot water in a circular motion to bloom the coffee.",
      "Continue pouring water in intervals until desired volume is reached.",
    ],
    type: "equipment",
  },
  grinder: {
    name: "Coffee Grinder",
    text: "High-quality burr grinders for consistent grind sizes, essential for various brewing methods. Adjustable settings for espresso, French press, and drip coffee.",
    list: [
      "Choose the grind size suitable for your brewing method.",
      "Fill the hopper with fresh coffee beans.",
      "Adjust the grinder settings as needed.",
      "Turn on the grinder to grind the beans.",
      "Empty the ground coffee into your brewing equipment.",
    ],
    type: "equipment",
  },
  "milk-frother": {
    name: "Milk Frother",
    text: "Handheld and electric frothers for creating silky froth for cappuccinos and lattes. Includes tips for achieving perfect milk texture.",
    list: [
      "Pour cold milk into a frothing pitcher.",
      "Turn on the frother and immerse it just below the surface of the milk.",
      "Move the frother up and down to create froth.",
      "Continue until the milk has doubled in volume.",
      "Pour the frothed milk into your coffee drink.",
    ],
    type: "equipment",
  },
};

// Details Pop up for each product
const showDetailsPop = (id) => {
  if (!document.getElementById("detailsText")) return;
  const item = details[id];
  const frag = document.createDocumentFragment();
  const name = item.name;
  const text = item.text;
  const list = item.list;
  const type = item.type;

  const nameText = document.createElement("h3");
  nameText.textContent = name;

  const textPara = document.createElement("p");
  textPara.textContent = text;

  const listText = document.createElement("ul");
  list.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    listText.appendChild(li);
  });

  frag.appendChild(nameText);
  frag.appendChild(textPara);
  frag.appendChild(listText);

  detailsText.appendChild(frag);
  detailsImg.src = `./images/${type}/${id}.webp`;
  detailsImg.alt = item.name;
};

// Hiding Pop up
const hideDetailsPop = () => {
  if (!document.getElementById("detailsText")) return;
  blurWrapper.style.display = "none";
  detailsText.innerHTML = "";
  detailsImg.src = "";
  detailsImg.alt = "";
};

// Adding Event Listener to details buttons
const detailsBtns = document.querySelectorAll(".btnDetails");
if (detailsBtns.length > 0) {
  detailsBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      blurWrapper.style.display = "grid";
      showDetailsPop(btn.getAttribute("data-id"));
    });
  });
}

// Adding Event Listener to blur element and close buttons
if (document.querySelector("#blurWrapper")) {
  blurWrapper.addEventListener("click", () => {
    hideDetailsPop();
  });
  popup.addEventListener("click", (e) => {
    e.stopPropagation();
  });
  popClose.addEventListener("click", () => {
    hideDetailsPop();
  });
}

// Search List showing function
const showSearchList = (list) => {
  searchList.innerHTML = "";
  if (list.length == 0) return;
  list.forEach(({ name, type, id }) => {
    const link = document.createElement("a");
    link.setAttribute(
      "href",
      type === "coffees"
        ? `coffee-selection.html#${id}`
        : `equipment.html#${id}`,
    );
    link.textContent = name;
    const li = document.createElement("li");
    li.appendChild(link);
    searchList.appendChild(li);
  });
};

// Search List getting function
const getSearchList = (input) => {
  const arr = [];
  Object.entries(details).forEach(([key, detail]) => {
    const index = detail.name.toLowerCase().search(input.toLowerCase());
    if (index != -1) {
      arr.push({ name: detail.name, type: detail.type, id: key });
    }
  });
  return arr;
};

// Refreshing SearchList on input change
document.querySelector("#search").addEventListener("input", () => {
  console.log(getSearchList(search.value));
  showSearchList(getSearchList(search.value));
});

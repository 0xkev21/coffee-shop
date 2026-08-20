const events = {
  "coffee-tasting-session": {
    title: "Coffee Tasting Sessions",
    description: "Explore a variety of coffee profiles with guided tastings.",
    details: [
      "Location: Bean Boutique Cafe, Brewtown",
      "Date: March 15th, 2025",
      "Time: 4:00 PM - 6:00 PM",
    ],
  },
  "coffee-brewing-training": {
    title: "Brewing Classes",
    description:
      "Learn brewing techniques for French press, espresso, and more.",
    details: [
      "Location: Bean Boutique Cafe, Brewtown",
      "Date: April 10th, 2025",
      "Time: 3:00 PM - 5:00 PM",
    ],
  },
  roaster: {
    title: "Meet-the-Roaster",
    description: "An interactive session with our in-house coffee roaster.",
    details: [
      "Location: Bean Boutique Cafe, Brewtown",
      "Date: May 20th, 2025",
      "Time: 5:00 PM - 7:00 PM",
    ],
  },
  "latte-art": {
    title: "Latte Art Workshop",
    description: "Master the art of creating stunning latte designs.",
    details: [
      "Location: Bean Boutique Cafe, Brewtown",
      "Date: June 5th, 2025",
      "Time: 2:00 PM - 4:00 PM",
    ],
  },
  "cold-coffee": {
    title: "Cold Brew 101",
    description:
      "Learn the secrets of making smooth and refreshing cold brew coffee.",
    details: [
      "Location: Bean Boutique Cafe, Brewtown",
      "Date: June 20th, 2025",
      "Time: 3:30 PM - 5:30 PM",
    ],
  },
  "coffee-parings": {
    title: "Coffee and Dessert Pairing Night",
    description: "Experience perfect pairings of coffee and sweet treats.",
    details: [
      "Location: Bean Boutique Cafe, Brewtown",
      "Date: July 10th, 2025",
      "Time: 6:00 PM - 8:00 PM",
    ],
  },
  barista: {
    title: "Barista Skills Training",
    description: "Enhance your barista skills with professional guidance.",
    details: [
      "Location: Bean Boutique Cafe, Brewtown",
      "Date: July 25th, 2025",
      "Time: 1:00 PM - 5:00 PM",
    ],
  },
  "guest-roaster": {
    title: "Special Guest Roaster Event",
    description:
      "Meet a renowned guest roaster and taste their signature coffee.",
    details: [
      "Location: Bean Boutique Cafe, Brewtown",
      "Date: August 15th, 2025",
      "Time: 4:00 PM - 6:00 PM",
    ],
  },
  "eco-friendly": {
    title: "Sustainable Coffee Practices Seminar",
    description:
      "Learn about ethical sourcing and brewing eco-friendly coffee.",
    details: [
      "Location: Bean Boutique Cafe, Brewtown",
      "Date: August 30th, 2025",
      "Time: 2:30 PM - 4:30 PM",
    ],
  },
};

const showEventDetailsPop = (id) => {
  const event = events[id];
  console.log(event);
  eventTitle.textContent = event.title;
  eventDes.textContent = event.description;
  console.log(eventDes);
  console.log(eventTitle);
  console.log(event);

  const frag = document.createDocumentFragment();
  event.details.forEach((detail) => {
    const li = document.createElement("li");
    li.textContent = detail;
    frag.appendChild(li);
  });

  locDateTime.appendChild(frag);

  detailsImg.src = `./images/event-workshops/${id}.webp`;
  detailsImg.alt = item.name;
};

const hideEventDetailsPop = () => {
  blurWrapperEvent.style.display = "none";
  eventTitle.textContent = '';
  eventDes.textContent = '';
  locDateTime.innerHTML = '';
  detailsImg.src = '';
  detailsImg.alt = '';
};

const eventDetailsBtns = document.querySelectorAll(".btnEventDetails");
console.log(eventDetailsBtns);

eventDetailsBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    blurWrapperEvent.style.display = "grid";
    showEventDetailsPop(btn.getAttribute("data-id"));
  });
});

blurWrapperEvent.addEventListener("click", () => {
  hideEventDetailsPop();
});
popCloseEvent.addEventListener("click", () => {
  hideEventDetailsPop();
});
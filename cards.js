const cards = [
  {
    id: 1,
    title: "Learn JavaScript",
    description: "Understand the basics of JavaScript.",
    imageUrl: "https://placehold.co/300x200",
    link: "https://javascript.info"
  },
  {
    id: 2,
    title: "Learn HTML",
    description: "Learn how to structure web pages.",
    imageUrl: "https://placehold.co/300x200",
    link: "https://developer.mozilla.org/en-US/docs/Web/HTML"
  },
  {
    id: 3,
    title: "Learn CSS",
    description: "Learn how to style modern websites.",
    imageUrl: "https://placehold.co/300x200",
    link: "https://developer.mozilla.org/en-US/docs/Web/CSS"
  }
];

const container = document.getElementById("cards-container");

cards.forEach(function(card) {
  const cardElement = document.createElement("div");
  cardElement.classList.add("card");

  const image = document.createElement("img");
  image.src = card.imageUrl;
  image.alt = card.title;

  const title = document.createElement("h3");
  title.textContent = card.title;

  const description = document.createElement("p");
  description.textContent = card.description;

  const link = document.createElement("a");
  link.href = card.link;
  link.textContent = "Open link";
  link.target = "_blank";

  cardElement.appendChild(image);
  cardElement.appendChild(title);
  cardElement.appendChild(description);
  cardElement.appendChild(link);

  cardElement.addEventListener("click", function() {
    cardElement.classList.toggle("highlight");
    console.log("Clicked card:", card.title);
  });

  container.appendChild(cardElement);
});

// Reduce
const totalCharacters = cards.reduce(function(total, card) {
  return total + card.title.length;
}, 0);

console.log("Total number of characters in all titles:", totalCharacters);

// Sort
const sortedCards = [...cards].sort(function(a, b) {
  return a.title.localeCompare(b.title);
});

console.log("Cards sorted alphabetically:", sortedCards);

// Filter
const filteredCards = cards.filter(function(card) {
  return card.description.includes("Learn");
});

console.log("Cards with word 'Learn' in description:", filteredCards);

// Map
const cardTitles = cards.map(function(card) {
  return card.title;
});

console.log("Only card titles:", cardTitles);
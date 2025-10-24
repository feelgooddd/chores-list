const choreInput = document.getElementById("input-chore");
const btnAddChore = document.getElementById("btn-add");
const btnDeleteChore = document.getElementById("btn-delete");
const choresListDiv = document.getElementById("chores-container");

// State
let choresArray = JSON.parse(localStorage.getItem("choresArray")) || [];
let selected = JSON.parse(localStorage.getItem("selected")) || [];
// Convert old string data to objects
choresArray = choresArray.map((chore) =>
  typeof chore === "string"
    ? { text: chore, date: new Date().toLocaleString() }
    : chore
);

// Render chores on page load
renderChores();

// Save state to localStorage
function saveState() {
  localStorage.setItem("choresArray", JSON.stringify(choresArray));
  localStorage.setItem("selected", JSON.stringify(selected));
}

// Add chore
btnAddChore.addEventListener("click", () => {
  const value = choreInput.value.trim();
  const normalizedValue = value.toLowerCase();
  if (!value) return;

  // Prevent duplicates
  if (
    choresArray.some((chore) => chore.text.toLowerCase() === normalizedValue)
  ) {
    alert("This chore already exists!");
    return;
  }

  const date = new Date();
  choresArray.push({
    text: value,
    date: date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long", // full month name
      day: "numeric",
    }),
    time: date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }); // store text + date
  choreInput.value = "";
  saveState();
  renderChores();
});

// Delete selected chores
btnDeleteChore.addEventListener("click", () => {
  choresArray = choresArray.filter((chore) => !selected.includes(chore.text));
  selected = [];
  saveState();
  renderChores();
});

// Render all chores
function renderChores() {
  choresListDiv.innerHTML = "";
  choresArray.forEach((chore) => {
    const choreDiv = document.createElement("div");
    choreDiv.classList.add("chore-card");
    if (selected.includes(chore.text)) choreDiv.classList.add("selected");

    // Chore text
    const choreText = document.createElement("p");
    choreText.classList.add("chore-card__text");
    choreText.textContent = chore.text;

    // Container for date + time
    const dateTimeDiv = document.createElement("div");
    dateTimeDiv.classList.add("chore-card__datetime");

    // Chore date
    const choreDate = document.createElement("p");
    choreDate.classList.add("chore-card__date");
    choreDate.textContent = chore.date;

    // Chore time
    const choreTime = document.createElement("p");
    choreTime.classList.add("chore-card__time");
    choreTime.textContent = chore.time;

    // Append date and time to their container
    dateTimeDiv.appendChild(choreDate);
    dateTimeDiv.appendChild(choreTime);

    // Append elements to chore card
    choreDiv.appendChild(choreText);
    choreDiv.appendChild(dateTimeDiv);
    choresListDiv.appendChild(choreDiv);
  });
}

// Handle selection
document.addEventListener("click", (e) => {
  const choreCard = e.target.closest(".chore-card");
  if (!choreCard) return;

  const choreText = choreCard.querySelector(".chore-card__text").textContent;

  if (!selected.includes(choreText)) {
    selected.push(choreText);
    choreCard.classList.add("selected");
  } else {
    selected = selected.filter((item) => item !== choreText);
    choreCard.classList.remove("selected");
  }

  saveState();
});

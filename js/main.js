// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.
"I used Claude to test run it and check any errors after i drafted my code and let Claude guide me how to improve the code"
// I tested everything myself and can explain each line.
// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Menu";

const themeBtn = document.querySelector("#themeBtn");
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
const items = [
    { id: 1, title: "Latte", category: "Drinks", price: 4 },
    { id: 2, title: "Iced Tea", category: "Drinks", price: 3 },
    { id: 3, title: "Hot Chocolate", category: "Drinks", price: 5 },
    { id: 4, title: "Water", category: "Drinks", price: 0 },
    { id: 5, title: "Muffin", category: "Snacks", price: 3 },
    { id: 6, title: "Cookie", category: "Snacks", price: 2 },
    { id: 7, title: "Chicken Wrap", category: "Meals", price: 9 },
    { id: 8, title: "Veggie Bowl", category: "Meals", price: 11 },
    { id: 9, title: "Grilled Cheese", category: "Meals", price: 7 },
    { id: 10, title: "Soup of the Day", category: "Meals", price: 6 }
  ];

function priceLabel(price) {
    if (price === 0) {
      return "Free";
    } else if (price < 5) {
      return "Under $5";
    }
    return "$" + price;
  }

function cardHTML(item) {
    return `
      <div class="col-12 md:col-6 lg:col-4">
        <div class="card h-100">
          <div class="card-body d-flex flex-column">
            <h3 class="card-title">${item.title}</h3>
            <p>${item.category} · ${priceLabel(item.price)}</p>
            <button type="button" class="btn-solid theme-primary mt-auto save-btn"
              data-id="${item.id}" aria-pressed="false">Save</button>
          </div>
        </div>
      </div>`;
  }
/* ==========================================================
   KenelysDR — script.js
   Four JavaScript functions:
   1. toggleMobileMenu()     -> opens/closes the nav on small screens (index/all pages)
   2. validateContactForm()  -> checks the contact form before "sending" (contact.html)
   3. estimateTripBudget()   -> uses trip length + travel style input to build
                                 a custom budget estimate (tips.html)
   4. matchDestination()     -> uses a user-selected interest to recommend
                                 a region, written dynamically into the page (destinations.html)
   ========================================================== */

// 1. Mobile navigation toggle
function toggleMobileMenu() {
  const navLinks = document.querySelector(".navlinks");
  const toggleBtn = document.querySelector(".nav-toggle");
  navLinks.classList.toggle("open");

  // update aria-expanded so screen readers know the menu state
  const isOpen = navLinks.classList.contains("open");
  toggleBtn.setAttribute("aria-expanded", isOpen);
}

// 2. Contact form validation
function validateContactForm(event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const feedback = document.getElementById("form-feedback");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let errors = [];

  if (name.value.trim() === "") {
    errors.push("Please enter your name.");
  }
  if (!emailPattern.test(email.value.trim())) {
    errors.push("Please enter a valid email address.");
  }
  if (message.value.trim() === "") {
    errors.push("Please enter a message.");
  }

  if (errors.length > 0) {
    feedback.textContent = errors.join(" ");
    feedback.style.color = "#c0392b";
  } else {
    feedback.textContent = "Thanks, " + name.value.trim() + "! Your message has been received.";
    feedback.style.color = "#0B4F4A";
    event.target.reset();
  }

  return false;
}

// 3. Trip budget estimator (tips.html)
// Reads a number input (days) and a select input (travel style),
// then writes a custom estimate back onto the page.
function estimateTripBudget(event) {
  event.preventDefault();

  const daysInput = document.getElementById("trip-days");
  const styleSelect = document.getElementById("travel-style");
  const output = document.getElementById("budget-output");

  const days = parseInt(daysInput.value, 10);

  // per-day rate in USD for each travel style, based on user's selection
  const ratesPerDay = {
    budget: 70,
    mid: 150,
    luxury: 320
  };

  if (isNaN(days) || days < 1) {
    output.textContent = "Please enter a valid number of days.";
    output.style.color = "#c0392b";
    return false;
  }

  const style = styleSelect.value;
  const rate = ratesPerDay[style];
  const total = days * rate;
  const styleLabel = styleSelect.options[styleSelect.selectedIndex].text;

  // dynamically place the custom result text on the page
  output.textContent =
    "For " + days + " day" + (days > 1 ? "s" : "") + " at a " +
    styleLabel.toLowerCase() + " pace, budget about $" +
    total.toLocaleString() + " USD (roughly $" + rate + "/day), not including flights.";
  output.style.color = "#0B4F4A";

  return false;
}

// 4. Destination matcher (destinations.html)
// Reads the user's selected interest and writes a custom
// recommendation into the page — no reload needed.
function matchDestination() {
  const select = document.getElementById("interest-select");
  const output = document.getElementById("match-output");
  const interest = select.value;

  const recommendations = {
    beaches: "Punta Cana is your spot — long white-sand beaches and the widest range of resorts on the island.",
    city: "Santo Domingo is your spot — cobblestone streets, colonial cathedrals, and real city life in the Colonial Zone.",
    nature: "Puerto Plata is your spot — take the cable car up Mount Isabel de Torres and explore the Amber Coast's waterfalls.",
    whales: "Samaná is your spot — humpback whale season runs January through March, alongside waterfalls and quiet beaches."
  };

  output.textContent = recommendations[interest];
  output.style.color = "#0B4F4A";
}

// Wire up the hamburger button, and any widget buttons, once the page has loaded
document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.querySelector(".nav-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleMobileMenu);
  }

  // wire up the budget form (tips.html) if it's present on this page
  const budgetForm = document.getElementById("budget-form");
  if (budgetForm) {
    budgetForm.addEventListener("submit", estimateTripBudget);
  }

  // wire up the destination matcher button (destinations.html) if present
  const matchBtn = document.getElementById("match-btn");
  if (matchBtn) {
    matchBtn.addEventListener("click", matchDestination);
  }
});

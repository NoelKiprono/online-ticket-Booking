// ---------- Routes page: search ----------
const routeSearch = document.getElementById("routeSearch");

if (routeSearch) {
  function filterRoutes() {
    const word = routeSearch.value.trim().toLowerCase();
    let found = 0;

    document.querySelectorAll(".region").forEach(function (region) {
      let foundInRegion = 0;

      region.querySelectorAll(".route").forEach(function (card) {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const match = title.includes(word);
        card.classList.toggle("d-none", !match);
        if (match) foundInRegion++;
      });

      region.classList.toggle("d-none", foundInRegion === 0);
      found += foundInRegion;
    });

    document.getElementById("noResults").classList.toggle("d-none", found > 0);
  }

  
  const params = new URLSearchParams(window.location.search);
  routeSearch.value = params.get("search") || "";
  routeSearch.addEventListener("input", filterRoutes);
  filterRoutes();
}

// ---------- Booking page
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  const route = document.getElementById("route");
  const date = document.getElementById("date");
  const seats = document.getElementById("seats");
  const total = document.getElementById("total");
  const message = document.getElementById("message");

  // Block past dates (uses the visitor's local date)
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  date.min = now.getFullYear() + "-" + month + "-" + day;

  // Pre-select the route chosen on another page
  const chosen = new URLSearchParams(window.location.search).get("route");
  Array.from(route.options).forEach(function (option) {
    if (option.value === chosen) route.value = chosen;
  });

  function getTotal() {
    const fare = Number(route.selectedOptions[0].dataset.fare || 0);
    return fare * Number(seats.value);
  }

  function showTotal() {
    total.textContent = "KSh " + getTotal().toLocaleString();
    message.classList.add("d-none"); // hide old message after a change
  }

  bookingForm.addEventListener("input", showTotal);
  bookingForm.addEventListener("change", showTotal);
  showTotal();

  // The browser checks the required fields before this runs
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const routeName = route.selectedOptions[0].textContent;

    message.textContent =
      "DEMO ONLY: no money was taken and this is not a real ticket. " +
      "Thank you " + name + ". " + seats.value + " seat(s), " + routeName +
      " on " + date.value + ". Total: KSh " + getTotal().toLocaleString() + ".";
    message.classList.remove("d-none");
  });
}

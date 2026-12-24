// Hamburger menu (mobile)
function toggleMenu() {
  var nav = document.getElementById("myTopnav");
  var open = nav.classList.toggle("responsive");
  document.getElementById("menuBtn").setAttribute("aria-expanded", open);
}

// "Order" dropdown (click / Enter / Space)
function toggleDropdown() {
  var drop = document.getElementById("orderDropdown");
  var open = drop.classList.toggle("show");
  document.getElementById("orderBtn").setAttribute("aria-expanded", open);
}

// Close dropdown when clicking elsewhere
window.addEventListener("click", function (e) {
  var drop = document.getElementById("orderDropdown");
  if (drop && !drop.contains(e.target)) {
    drop.classList.remove("show");
    document.getElementById("orderBtn").setAttribute("aria-expanded", "false");
  }
});

// Close dropdown with Esc key
document.addEventListener("keydown", function (e) {
  var drop = document.getElementById("orderDropdown");
  if (e.key === "Escape" && drop && drop.classList.contains("show")) {
    drop.classList.remove("show");
    document.getElementById("orderBtn").setAttribute("aria-expanded", "false");
    document.getElementById("orderBtn").focus();
  }
});

// Menu filter (used on digitalmenu.html only)
function filterMenu(category, btn) {
  var items = document.getElementsByClassName("menu-item");
  for (var i = 0; i < items.length; i++) {
    var match = category === "all" || items[i].getAttribute("data-cat") === category;
    if (match) {
      items[i].classList.remove("hide");
    } else {
      items[i].classList.add("hide");
    }
  }
  var buttons = document.getElementsByClassName("filter-btn");
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove("active");
    buttons[j].setAttribute("aria-pressed", "false");
  }
  btn.classList.add("active");
  btn.setAttribute("aria-pressed", "true");
}

// Show filter buttons only when JavaScript is running
var filters = document.getElementById("filters");
if (filters) { filters.hidden = false; }
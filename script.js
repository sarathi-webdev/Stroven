function addToCart(button) {
  button.innerText = "✅ Added";
  button.style.background = "#6c757d";
  button.disabled = true;
}
function openNav() {
  document.getElementById("mySidenav").style.width = "250px";
  document.getElementById("overlay").style.width = "100%";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
  document.getElementById("overlay").style.width = "0";
}

function toggleMenu(id) {
  
  const menu = document.getElementById(id);
  const overlay = document.getElementById("overlay");

  // Toggle only when clicking "Categories"
  if (menu.style.display === "block") {
    menu.style.display = "none";
    overlay.style.display = "none";
  } else {
    closeAllMenus();
    menu.style.display = "block";
    overlay.style.display = "block";
  }
}

function closeAllMenus() {
  const submenus = document.querySelectorAll(".submenu");
  const overlay = document.getElementById("overlay");

  submenus.forEach(menu => {
    menu.style.display = "none";
  });

  overlay.style.display = "none";
}
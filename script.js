
document.addEventListener("DOMContentLoaded", function() {

  const navLinks = document.querySelectorAll("nav ul li a");


  navLinks.forEach(link => {

    link.addEventListener("mouseover", () => {
      link.style.backgroundColor = "#00bfff"; // svijetloplava
      link.style.transition = "background-color 0.3s ease";
    });


    link.addEventListener("mouseout", () => {

      if (!link.classList.contains("active")) {
        link.style.backgroundColor = "#2c2c2c";
      } else {
        link.style.backgroundColor = "#007bff"; // aktivni ostaje plav
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", function() {


  const navLinks = document.querySelectorAll("nav ul li a");
  navLinks.forEach(link => {
    link.addEventListener("mouseover", () => {
      link.style.backgroundColor = "#00bfff";
      link.style.transition = "background-color 0.3s ease";
    });
    link.addEventListener("mouseout", () => {
      if (!link.classList.contains("active")) {
        link.style.backgroundColor = "#2c2c2c";
      } else {
        link.style.backgroundColor = "#007bff";
      }
    });
  });


  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", function(e) {

      const ime = document.getElementById("ime").value.trim();
      const iskustvo = document.getElementById("iskustvo").value;
      const materijal = document.querySelector('input[name="materijal"]:checked');
      

      if (ime === "") {
        alert("Molimo unesite vaše ime.");
        e.preventDefault();
        return;
      }

      if (iskustvo === "") {
        alert("Molimo odaberite da li imate iskustva s 3D printanjem.");
        e.preventDefault();
        return;
      }

      if (!materijal) {
        alert("Molimo odaberite materijal koji najčešće koristite.");
        e.preventDefault();
        return;
      }


      alert("Hvala! Vaša anketa je uspješno poslana 😊");
    });
  }
});

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      themeToggle.textContent = "Svijetli mod";
    } else {
      themeToggle.textContent = "Tamni mod";
    }
  });
}

// Update this address before publishing your portfolio.
const CONTACT_EMAIL = "your.email@example.com";

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("emailDisplay").textContent = CONTACT_EMAIL;

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("printResume").addEventListener("click", () => window.print());

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  if (CONTACT_EMAIL === "your.email@example.com") {
    alert("Please update CONTACT_EMAIL in script.js with your real professional email first.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Project enquiry from " + data.get("name"));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
    "\n\nProject details:\n" + data.get("message")
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

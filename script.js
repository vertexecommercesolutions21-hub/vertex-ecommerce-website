const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if (menuToggle) menuToggle.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiryForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const fields = [
    "Hello Vertex E-Commerce, I would like to enquire about your marketplace services.",
    `Name: ${form.get("name")}`,
    `Business: ${form.get("business") || "Not provided"}`,
    `Phone: ${form.get("phone")}`,
    `Marketplace: ${form.get("marketplace")}`,
    `Service: ${form.get("service")}`,
    `Message: ${form.get("message") || "Not provided"}`
  ];
  const url = `https://wa.me/919899436973?text=${encodeURIComponent(fields.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

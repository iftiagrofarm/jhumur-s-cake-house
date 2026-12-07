// আপনার ব্যবসার আসল তথ্য এখানে বসান
const BUSINESS_WHATSAPP = "8801XXXXXXXXX"; // country code সহ, + চিহ্ন ছাড়া
const BUSINESS_PHONE = "+8801XXXXXXXXX";

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

function openWhatsApp(message) {
  if (BUSINESS_WHATSAPP.includes("X")) {
    alert("প্রথমে script.js ফাইলে BUSINESS_WHATSAPP-এ আপনার WhatsApp নম্বর বসান।");
    return;
  }
  window.open(`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

document.querySelectorAll("[data-whatsapp]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openWhatsApp("আসসালামু আলাইকুম, Jhumur's Cake House থেকে কেক অর্ডার করতে চাই।");
  });
});

document.querySelectorAll(".add-order").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("cakeSelect").value = button.dataset.product;
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "আসসালামু আলাইকুম, Jhumur's Cake House-এ একটি অর্ডার করতে চাই।",
    `নাম: ${data.get("name")}`,
    `মোবাইল: ${data.get("phone")}`,
    `কেক: ${data.get("cake") || "নির্বাচন করা হয়নি"}`,
    `সাইজ: ${data.get("size")}`,
    `প্রয়োজনের তারিখ: ${data.get("date") || "জানানো হয়নি"}`,
    `ডেলিভারি: ${data.get("delivery")}`,
    `বিশেষ নির্দেশনা: ${data.get("details") || "নেই"}`
  ].join("\n");
  openWhatsApp(message);
});

document.querySelectorAll("[data-phone-link]").forEach(link => {
  link.href = `tel:${BUSINESS_PHONE}`;
  if (!BUSINESS_PHONE.includes("X")) link.textContent = BUSINESS_PHONE;
});

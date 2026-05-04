// ===============================
// NAVBAR MENU (Mobile)
// ===============================
function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("open");
}

// ===============================
// HERO DATE
// ===============================
document.getElementById("heroDate").textContent =
  new Date().toDateString();

// ===============================
// ROOMS DATA (ARRAY + LOOP)
// ===============================
const rooms = [
  {
    name: "Deluxe Room",
    price: "₹3000",
    img: "https://images.openai.com/static-rsc-4/r3FSoTc3oQPal5L7qpLaEZBj72eyas7-hQHMKDO5rhDd4EeWnRws6LBjJ5WpS7Pt_I622mztK9B45g1Ffo5EgVuRXY4D_4Y6lqCfsYqBMDS1PYsUhwlGuXzAFX9Vafnbq4xOPApGvefcwY_kD4yk_XhXx024wKovlfWE-UvYFDEXnsq6l1fqNLdhWGicTnhH?purpose=fullsize",
    desc: "Comfortable room with modern amenities",
    features: ["WiFi", "AC", "TV"]
  },
  {
    name: "Ocean Suite",
    price: "₹6000",
    img: "https://www.theleela.com/prod/content/assets/aio-banner/dekstop/Ocean%20View%20Suite_1920x950.webp?VersionId=UdNb5VbP6zmRdeFrCWnIwicMjfbYA4Z9",
    desc: "Ocean view luxury suite",
    features: ["Sea View", "King Bed", "Balcony"]
  },
  {
    name: "Presidential Villa",
    price: "₹12000",
    img: "https://www.theleela.com/prod/content/assets/aio-banner/dekstop/presidential-suite-leela-bhartiya-city-bangalore-1920x950.jpg?VersionId=TnpNi37YUJ4GOS2Z1xP8AkTv_IhYCb8o",
    desc: "Premium villa with private pool",
    features: ["Private Pool", "Butler", "Luxury"]
  }
];

const roomsGrid = document.getElementById("roomsGrid");

rooms.forEach(room => {
  const card = document.createElement("div");
  card.className = "room-card";

  card.innerHTML = `
    <div class="room-img-wrapper">
      <img src="${room.img}" alt="${room.name}">
    </div>
    <div class="room-body">
      <h3 class="room-name">${room.name}</h3>
      <p class="room-desc">${room.desc}</p>
      <div class="room-features">
        ${room.features.map(f => `<span class="room-feature-tag">${f}</span>`).join("")}
      </div>
      <div class="room-footer">
        <span class="room-price">${room.price}/night</span>
        <button class="btn-room" onclick="selectRoom('${room.name}')">Book</button>
      </div>
    </div>
  `;

  roomsGrid.appendChild(card);
});

// ===============================
// SELECT ROOM (DOM)
// ===============================
function selectRoom(roomName) {
  document.getElementById("roomType").value = roomName;
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

// ===============================
// GALLERY (WHILE LOOP)
// ===============================
const galleryImages = [
  "images/g1.jpg",
  "images/g2.jpg",
  "images/g3.jpg",
  "images/g4.jpg",
  "images/g5.jpg",
  "images/g6.jpg",
  "images/g7.jpg"
];

const galleryGrid = document.getElementById("galleryGrid");

let i = 0;
while (i < galleryImages.length) {
  const div = document.createElement("div");
  div.className = "gallery-item";

  const imgUrl = galleryImages[i];

  div.innerHTML = `
    <img src="${imgUrl}" onclick="openModal('${imgUrl}')">
  `;

  galleryGrid.appendChild(div);
  i++;
}

// ===============================
// MODAL (IMAGE POPUP)
// ===============================
function openModal(src) {
  document.getElementById("modalOverlay").classList.add("active");
  document.getElementById("modalImg").src = src;
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active");
}

// ===============================
// TESTIMONIALS (OBJECTS)
// ===============================
const testimonials = [
  {
    name: "Rahul Sharma",
    text: "Amazing experience! Highly recommended.",
    img: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Priya Verma",
    text: "Luxury at its best!",
    img: "https://randomuser.me/api/portraits/women/44.jpg"
  }
];

const testimonialsGrid = document.getElementById("testimonialsGrid");

testimonials.forEach(t => {
  const div = document.createElement("div");
  div.className = "testimonial-card";

  div.innerHTML = `
    <p class="testimonial-text">"${t.text}"</p>
    <div class="testimonial-guest">
      <img src="${t.img}" class="guest-avatar">
      <div>
        <div class="guest-name">${t.name}</div>
      </div>
    </div>
  `;

  testimonialsGrid.appendChild(div);
});

// ===============================
// BOOKING FORM VALIDATION
// ===============================
function handleBooking(e) {
  e.preventDefault();

  const name = document.getElementById("guestName").value;
  const email = document.getElementById("guestEmail").value;

  const error = document.getElementById("formError");
  const success = document.getElementById("formSuccess");

  if (name === "" || email === "") {
    error.style.display = "block";
    error.textContent = "Please fill all required fields!";
    success.style.display = "none";
    return;
  }

  error.style.display = "none";
  success.style.display = "block";
  success.textContent = "Your enquiry has been sent successfully!";
}

// ===============================
// POPUP (setTimeout)
// ===============================
setTimeout(() => {
  document.getElementById("popupOverlay").classList.add("active");
}, 3000);

function closePopup() {
  document.getElementById("popupOverlay").classList.remove("active");
}
window.onscroll = function () {
  document.getElementById("scrollTopBtn").style.display =
    window.scrollY > 200 ? "block" : "none";
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
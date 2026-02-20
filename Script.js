const cartCount = document.getElementById("cart-count");

let count = 0;

document.querySelector(".hero button").addEventListener("click", () => {
  count++;
  cartCount.textContent = count;
  alert("Product added to cart!");
});
// FLASH SALE PRODUCTS
const flashProducts = [
  {
    title: "Water Dispenser Hot & Cold",
    price: 6199,
    oldPrice: 7500,
    image: "./Images/download.jfif"
  },
  {
    title: "Euroken 24 Inch TV",
    price: 4464,
    oldPrice: 6000,
    image: "./Images/tv.jfif"
  },
  {
    title: "18 Inch Stand Fan",
    price: 1899,
    oldPrice: 2500,
    image: "./Images/stand.jfif"
  },
  {
    title: "Power Bank 10000mAh",
    price: 799,
    oldPrice: 1200,
    image: "./Images/power.jfif"
  },
  {
    title: "Realme Note 50",
    price: 8799,
    oldPrice: 9500,
    image: "./Images/realme.jfif"
  }
];

const flashContainer = document.getElementById("flash-products");

flashProducts.forEach(product => {
  const card = document.createElement("div");
  card.classList.add("product-card");

  card.innerHTML = `
    <img src="${product.image}">
    <div class="product-title">${product.title}</div>
    <div class="product-price">KSh ${product.price.toLocaleString()}</div>
    <div class="old-price">KSh ${product.oldPrice.toLocaleString()}</div>
  `;

  flashContainer.appendChild(card);
});


// COUNTDOWN TIMER (1 hour example)
let time = 3600;

setInterval(() => {
  let hours = Math.floor(time / 3600);
  let minutes = Math.floor((time % 3600) / 60);
  let seconds = time % 60;

  document.getElementById("hours").textContent = 
    String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = 
    String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = 
    String(seconds).padStart(2, "0");

  if (time > 0) {
    time--;
  }
}, 1000);


// Select all promo cards
const cards = document.querySelectorAll('.promo-card');

cards.forEach(card => {
    card.addEventListener('click', () => {
        const productName = card.querySelector('.product-name').innerText;
        alert(`Redirecting to details for: ${productName}`);
    });

    // Optional: Dynamic 3D tilt effect on hover
    card.addEventListener('mousemove', (e) => {
        let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });
});

const categories = [
  { name: "Earphones", img: "./Images/1.jfif" },
  { name: "Men Shoes", img: "./Images/2.webp" },
  { name: "Personal Care", img: "./Images/3.webp" },
  { name: "Women Bags", img: "./Images/4.webp" },
  { name: "Appliances", img: "./Images/5.webp" },
  { name: "Appliances", img: "./Images/6.webp" },
  { name: "Appliances", img: "./Images/7.webp" },
  { name: "Appliances", img: "./Images/8.webp" },
  { name: "Appliances", img: "./Images/9.webp" },
  { name: "Appliances", img: "./Images/10.webp" },
  { name: "Appliances", img: "./Images/11.webp" },
  { name: "Appliances", img: "./Images/12.webp" },
  { name: "Appliances", img: "./Images/13.webp" },
  { name: "Appliances", img: "./Images/14.webp" },
  { name: "Appliances", img: "./Images/15.webp" },
  { name: "Appliances", img: "./Images/16.webp" },
  { name: "Appliances", img: "./Images/17.webp" },
  { name: "Appliances", img: "./Images/18.webp" },
  { name: "Appliances", img: "./Images/19.webp" },
  { name: "Appliances", img: "./Images/20.webp" },
  // ... add all 20 items here
];

const grid = document.getElementById('categoryGrid');

categories.forEach(cat => {
  const item = document.createElement('div');
  item.className = 'category-item';
  
  item.innerHTML = `
    <div class="img-wrapper">
      <img src="${cat.img}" alt="${cat.name}">
    </div>
    <span class="category-label">${cat.name}</span>
  `;
  
  item.addEventListener('click', () => {
    console.log(`Navigating to ${cat.name} category...`);
  });

  grid.appendChild(item);
});

// Create button
const backToTop = document.createElement('button');
backToTop.innerHTML = "↑ Top";
backToTop.className = "top-btn";
document.body.appendChild(backToTop);

// Show button on scroll
window.onscroll = function() {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
};

// Scroll action
backToTop.onclick = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const seoText = document.querySelector('.about-text');
const toggleBtn = document.createElement('button');
toggleBtn.innerText = "Show More";
toggleBtn.style.color = "#4a90e2";

// Simple toggle logic
toggleBtn.onclick = () => {
    seoText.classList.toggle('expanded');
    toggleBtn.innerText = seoText.classList.contains('expanded') ? "Show Less" : "Show More";
};
// Create the floating contact button
const contactWidget = document.createElement('div');
contactWidget.className = 'floating-contact';
contactWidget.innerHTML = `
  <div class="contact-card">
    <img src="agent-icon.png" alt="Support">
    <span>Contact Us</span>
  </div>
`;
document.body.appendChild(contactWidget);

// Style it via JS or CSS
contactWidget.style.cssText = `
  position: fixed;
  right: 20px;
  bottom: 100px;
  background: white;
  border: 1px solid #ddd;
  padding: 10px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  cursor: pointer;
  z-index: 1000;
`;
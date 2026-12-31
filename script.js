// --- NAVIGATION SCREEN DOM ELEMENTS ---
const homeScreen = document.getElementById("home-screen");
const letterScreenWrapper = document.getElementById("letter-screen-wrapper");
const rainScreen = document.getElementById("rain-screen");

// --- INTERACTIVE LINK SELECTION HANDLERS ---
const readLetterBtn = document.getElementById("read-letter-btn");
const backToHomeBtn = document.getElementById("back-to-home-btn");
const rainToggleBtn = document.getElementById("rain-toggle-btn");
const stopRainBtn = document.getElementById("stop-rain-btn");

// --- MODAL POPUP DOM TARGETS ---
const calendarBtn = document.getElementById("calendar-btn");
const countdownModal = document.getElementById("countdown-modal");
const closeModalBtn = document.getElementById("close-modal-btn");

// --- RUNTIME TIMEOUT TRACKING HANDLES ---
let rainInterval = null;
let countdownInterval = null;

const secretMessages = [
  "I love you, Samprita, more than words can say. Happy today! 😘",
  "Baby don't you have any shame being thissss cutee? 🥺",
  "You are my universe ✨",
  "I love you I love you I love you I love you I love you I love you. ❤️",
  "You are the cutest and best gf in the world 🌎",
  "Do you have a name or can I just call you mine? 😉",
  "You're my favorite notification, Samprita. Real talk. 🥰",
  "If you were a triangle, you'd be acute one. 😂",
  "Just a reminder: you look absolutely breathtaking today. Yes, you.",
  "Sending a massive virtual hug to my favorite human ever! 🤗❤️",
  "How did I get so lucky to have Miss Dey in my life? 🥺",
  "You hold my whole heart, cutie. Completely and entirely. 🔐💖",
  "My days are just 100x better when I'm talking to you. 😘",
  "You're my absolute happy place, baby. ❤️",
];

// --- SCREEN NAVIGATION HANDLERS ---

readLetterBtn.addEventListener("click", function () {
  for (let i = 0; i < 5; i++) {
    createHeart(readLetterBtn);
  }
  homeScreen.classList.remove("active");
  setTimeout(() => {
    letterScreenWrapper.classList.add("active");
  }, 150);
});

backToHomeBtn.addEventListener("click", function () {
  letterScreenWrapper.classList.remove("active");
  setTimeout(() => {
    homeScreen.classList.add("active");
  }, 150);
});

// --- SURPRISE BUTTON INTERACTIVE TOGGLE ---
document
  .getElementById("surprise-btn")
  .addEventListener("click", function (event) {
    const message = document.getElementById("secret-message");
    const button = event.currentTarget;

    if (message.style.display === "block") {
      message.style.display = "none";
      button.textContent = "Click for a surprise";
    } else {
      message.style.display = "block";
      message.textContent =
        secretMessages[Math.floor(Math.random() * secretMessages.length)];
      button.textContent = "Close message";

      for (let i = 0; i < 25; i++) {
        createHeart(button);
      }
    }
  });

// --- CLICK BURST GENERATOR ---
function createHeart(button) {
  const heart = document.createElement("div");
  heart.classList.add("floating-heart");
  heart.innerHTML = "❤️";

  const rect = button.getBoundingClientRect();

  // Position relative to the viewport instead of requiring .container
  heart.style.position = "fixed";
  heart.style.left =
    rect.left + Math.random() * rect.width + "px";
  heart.style.top =
    rect.top - Math.random() * 30 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 2000);
}

// --- SCREEN 3: FULLSCREEN CONTINUOUS RAIN SYSTEM ---
function startHeartRain() {
  homeScreen.classList.remove("active");
  letterScreenWrapper.classList.remove("active");

  setTimeout(() => {
    rainScreen.classList.add("active");
    rainInterval = setInterval(createFallingHeart, 300);
  }, 150);
}

function stopHeartRain() {
  rainScreen.classList.remove("active");
  clearInterval(rainInterval);

  document.querySelectorAll(".falling-heart").forEach((h) => h.remove());
  setTimeout(() => {
    homeScreen.classList.add("active");
  }, 150);
}

function createFallingHeart() {
  const heart = document.createElement("div");
  heart.classList.add("falling-heart");
  heart.innerHTML = "❤️";

  const startPos = Math.random() * window.innerWidth;
  const duration = Math.random() * 3 + 5;
  const size = Math.random() * 20 + 15;
  const opacity = Math.random() * 0.5 + 0.5;

  heart.style.left = startPos + "px";
  heart.style.animationDuration = duration + "s";
  heart.style.fontSize = size + "px";
  heart.style.opacity = opacity;

  document.body.appendChild(heart);
  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

rainToggleBtn.addEventListener("click", startHeartRain);
stopRainBtn.addEventListener("click", stopHeartRain);

// --- SCREEN 4: COUNT-UP CALENDAR CALCULATION ENGINE ---
function updateCountdown() {
  const now = new Date();
  const targetDate = new Date("September 20, 2025 00:00:00").getTime();
  const nowTime = now.getTime();

  let difference = nowTime - targetDate;
  document.getElementById("countdown-title").textContent =
    "Time Since Sept 20, 2025 🗓️";

  if (difference < 0) difference = 0;

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(
    2,
    "0",
  );
  document.getElementById("seconds").textContent = String(seconds).padStart(
    2,
    "0",
  );
}

calendarBtn.addEventListener("click", function () {
  countdownModal.classList.add("active");
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
});

function closeModal() {
  countdownModal.classList.remove("active");
  clearInterval(countdownInterval);
}

closeModalBtn.addEventListener("click", closeModal);
countdownModal.addEventListener("click", function (e) {
  if (e.target === countdownModal) closeModal();
});

// ---- EVENT BUTTON CODE

const targetEventDate = "08-01";
const targetAnniDate = "09-20";
const newYearDate = "12-31";

const today = new Date();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

const currentDate = `${month}-${day}`;

const eventBtn = document.getElementById("event-day-btn");
const specialEventCard = document.getElementById("special-event-card");

const isEventDay =
    currentDate === targetEventDate ||
    currentDate === targetAnniDate ||
    currentDate === newYearDate;

// Event navigation button
eventBtn.style.display = "inline-block";

if (isEventDay) {
    eventBtn.textContent = "NEW";
    eventBtn.title = "New Event!";
    eventBtn.setAttribute("aria-label", "New Event");

    // Show Special Events card
    specialEventCard.style.display = "flex";
} else {
    // Normal 🎉 button
    eventBtn.textContent = "🎉";
    eventBtn.title = "Special Day";
    eventBtn.setAttribute("aria-label", "Special Day");

    // Hide entire Special Events card
    specialEventCard.style.display = "none";
}

eventBtn.addEventListener("click", function () {
    if (currentDate === targetEventDate) {
        window.location.href = "nationalday.html";
    } else if (currentDate === targetAnniDate) {
        window.location.href = "anniversary.html";
    } else if (currentDate === newYearDate){
        window.location.href = "https://jishnucode2.github.io/newYear2027/";
    } else {
        window.location.href = "games.html";
    }
});

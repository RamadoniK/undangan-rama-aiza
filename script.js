// Versi undangan: ?versi=abin atau ?versi=parit (default: abin)
const params = new URLSearchParams(window.location.search);
const requestedVersion = params.get("versi")?.toLowerCase();
const invitationVersion = requestedVersion === "parit" ? "parit" : "abin";

document.querySelectorAll(".reception-card").forEach((card) => {
  card.hidden = card.dataset.reception !== invitationVersion;
});

// Urutan pasangan mengikuti lokasi undangan: Aiza dahulu di Abin, Rama dahulu di Parit.
const profileRama = document.getElementById("profileRama");
const profileAiza = document.getElementById("profileAiza");
const profileContainer = document.querySelector(".couple-profiles");
if (profileContainer && profileRama && profileAiza) {
  if (invitationVersion === "abin") {
    profileContainer.insertBefore(profileAiza, profileRama);
  } else {
    profileContainer.insertBefore(profileRama, profileAiza);
  }
}

const eventMap = document.getElementById("eventMap");
const eventAddress = document.getElementById("eventAddress");
const directionsLink = document.getElementById("directionsLink");

if (invitationVersion === "parit") {
  // Koordinat lokasi: 0°36'14.90"S, 100°15'31.61"E
  const paritCoordinates = "-0.60413889,100.25878056";
  const paritDirectionsUrl = "https://www.google.com/maps/dir/?api=1&destination=-0.60413889%2C100.25878056";
  if (eventMap) {
    eventMap.src = "https://www.google.com/maps?q=-0.60413889,100.25878056&z=17&output=embed";
    eventMap.title = "Peta lokasi resepsi Parit Pontong, Toboh Ketek";
  }
  if (eventAddress) eventAddress.innerHTML = "Parit Pontong<br>Toboh Ketek, Kabupaten Padang Pariaman, Sumatera Barat.";
  if (directionsLink) directionsLink.href = paritDirectionsUrl;
}

const openButton = document.getElementById("openInvitation");
openButton?.addEventListener("click", () => {
  document.documentElement.classList.remove("scroll-locked");
  document.body.classList.remove("scroll-locked");
  const invitationSection = document.getElementById("invitation");
  if (invitationSection) {
    requestAnimationFrame(() => invitationSection.scrollIntoView({ behavior: "smooth", block: "start" }));
  }
});



// Efek gerak dekorasi saat halaman digulir (parallax ringan)
const cover = document.querySelector(".cover");
const coverArt = document.querySelector(".cover-art");
const houseLayer = document.querySelector(".cover-house");
const plantLayer = document.querySelector(".cover-plants");
const cloudLayer = document.querySelector(".cover-clouds");
const floralLayer = document.querySelector(".cover-florals");
const frameLayer = document.querySelector(".cover-frame");
let scrollTicking = false;

function updateParallax() {
  const scrollY = window.scrollY || window.pageYOffset;
  if (cover && scrollY < cover.offsetHeight + 100) {
    if (coverArt) coverArt.style.transform = `translate3d(0, ${scrollY * 0.16}px, 0) scale(1.04)`;
    if (houseLayer) houseLayer.style.transform = `translate3d(0, ${scrollY * -0.035}px, 0)`;
    if (plantLayer) plantLayer.style.transform = `translate3d(0, ${scrollY * -0.075}px, 0)`;
    if (cloudLayer) cloudLayer.style.transform = `translate3d(0, ${scrollY * -0.10}px, 0)`;
    if (floralLayer) floralLayer.style.transform = `translate3d(0, ${scrollY * -0.06}px, 0)`;
    if (frameLayer) frameLayer.style.transform = `translate3d(0, ${scrollY * -0.025}px, 0)`;
  }
  scrollTicking = false;
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateParallax);
    scrollTicking = true;
  }
}, { passive: true });
updateParallax();

// Konten muncul lembut ketika memasuki area pandang
const revealTargets = document.querySelectorAll(
  ".welcome .section-inner, .countdown-section .section-inner, .events .section-inner, .event-card, .location-section .section-inner, .gift-section .section-inner, .gift-card, .footer > *"
);
revealTargets.forEach((item) => item.classList.add("scroll-reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach((item) => revealObserver.observe(item));
} else {
  revealTargets.forEach((item) => item.classList.add("is-visible"));
}

const weddingDate = new Date("2027-03-29T09:00:00+07:00").getTime();
const countdownIds = ["days", "hours", "minutes", "seconds"];
function updateCountdown() {
  const distance = weddingDate - Date.now();
  const values = distance <= 0 ? [0,0,0,0] : [
    Math.floor(distance / 86400000),
    Math.floor((distance / 3600000) % 24),
    Math.floor((distance / 60000) % 60),
    Math.floor((distance / 1000) % 60)
  ];
  countdownIds.forEach((id, index) => {
    const node = document.getElementById(id);
    if (node) node.textContent = String(values[index]).padStart(2, "0");
  });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

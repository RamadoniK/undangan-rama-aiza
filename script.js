// Versi undangan: ?versi=abin atau ?versi=parit (default: abin)
const params = new URLSearchParams(window.location.search);
const requestedVersion = params.get("versi")?.toLowerCase();
const invitationVersion = requestedVersion === "parit" ? "parit" : "abin";

document.querySelectorAll(".reception-card").forEach((card) => {
  card.hidden = card.dataset.reception !== invitationVersion;
});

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

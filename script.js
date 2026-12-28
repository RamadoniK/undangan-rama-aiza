const openButton = document.getElementById("openInvitation");
openButton?.addEventListener("click", () => {
  // Lepaskan kunci scroll hanya setelah pengunjung menekan tombol.
  document.documentElement.classList.remove("scroll-locked");
  document.body.classList.remove("scroll-locked");

  const invitationSection = document.getElementById("invitation");
  if (invitationSection) {
    requestAnimationFrame(() => {
      invitationSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
});

const weddingDate = new Date("2027-03-28T09:00:00+07:00").getTime();
const countdownIds = ["days", "hours", "minutes", "seconds"];

function updateCountdown() {
  const distance = weddingDate - Date.now();
  if (distance <= 0) {
    countdownIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) node.textContent = "00";
    });
    return;
  }

  const values = [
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

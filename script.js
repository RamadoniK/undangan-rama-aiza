// Versi undangan: ?versi=abin atau ?versi=parit (default: abin)
const params = new URLSearchParams(window.location.search);
const requestedVersion = params.get("versi")?.toLowerCase();
const invitationVersion = requestedVersion === "parit" ? "parit" : "abin";

document.querySelectorAll(".reception-card").forEach((card) => {
  card.hidden = card.dataset.reception !== invitationVersion;
});

// Urutan pasangan mengikuti lokasi undangan: Aiza dahulu di Abin, Rama dahulu di Parit.
const profileContainer = document.querySelector(".couple-profiles");
if (profileContainer) {
  profileContainer.classList.toggle("abin-order", invitationVersion === "abin");
  profileContainer.classList.toggle("parit-order", invitationVersion === "parit");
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


// Buku ucapan bersama Supabase. Isi URL dan anon key setelah proyek dibuat.
(() => {
  const SUPABASE_URL = "PASTE_SUPABASE_PROJECT_URL_HERE";
  const SUPABASE_ANON_KEY = "PASTE_SUPABASE_ANON_KEY_HERE";
  const messagesBox = document.getElementById("guestMessages");
  const statusNode = document.getElementById("guestChatStatus");
  const form = document.getElementById("guestMessageForm");
  if (!messagesBox || !form) return;

  const feedback = document.getElementById("guestChatFeedback");
  const sendButton = document.getElementById("guestSendButton");
  const nameInput = document.getElementById("guestName");
  const messageInput = document.getElementById("guestMessage");
  const configReady = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("PASTE_") && !SUPABASE_ANON_KEY.includes("PASTE_");

  function showStatus(message) {
    if (statusNode) { statusNode.textContent = message; statusNode.hidden = false; }
  }
  function addMessage(item) {
    if (statusNode) statusNode.hidden = true;
    const bubble = document.createElement("article");
    bubble.className = "guest-message";
    const author = document.createElement("p");
    author.className = "guest-message-name";
    author.textContent = item.name;
    const body = document.createElement("p");
    body.className = "guest-message-text";
    body.textContent = item.message;
    const time = document.createElement("p");
    time.className = "guest-message-time";
    const date = new Date(item.created_at);
    time.textContent = Number.isNaN(date.getTime()) ? "" : date.toLocaleString("id-ID", {dateStyle:"medium",timeStyle:"short"});
    bubble.append(author, body, time);
    messagesBox.appendChild(bubble);
  }
  if (!configReady) {
    showStatus("Buku ucapan sedang disiapkan. Silakan kembali sebentar lagi.");
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (feedback) feedback.textContent = "Koneksi buku ucapan belum diaktifkan.";
    });
    return;
  }

  const library = document.createElement("script");
  library.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  library.onload = async () => {
    const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    async function loadMessages() {
      const {data,error} = await client.from("guest_wishes").select("id,name,message,created_at").order("created_at",{ascending:true}).limit(100);
      if (error) { showStatus("Ucapan belum dapat dimuat. Coba muat ulang halaman."); return; }
      messagesBox.querySelectorAll(".guest-message").forEach(node => node.remove());
      if (!data || data.length === 0) { showStatus("Belum ada ucapan. Jadilah yang pertama mengirim doa!"); return; }
      data.forEach(addMessage);
      messagesBox.scrollTop = messagesBox.scrollHeight;
    }
    await loadMessages();
    client.channel("shared-guest-wishes")
      .on("postgres_changes",{event:"INSERT",schema:"public",table:"guest_wishes"},payload => {
        if (statusNode) statusNode.hidden = true;
        addMessage(payload.new);
        messagesBox.scrollTop = messagesBox.scrollHeight;
      }).subscribe();

    form.addEventListener("submit", async event => {
      event.preventDefault();
      const name = nameInput.value.trim().replace(/\\s+/g," ");
      const message = messageInput.value.trim();
      if (!name || !message || name.length > 50 || message.length > 500) return;
      sendButton.disabled = true;
      if (feedback) feedback.textContent = "Mengirim ucapan...";
      const {error} = await client.from("guest_wishes").insert({name,message});
      sendButton.disabled = false;
      if (error) {
        if (feedback) feedback.textContent = "Ucapan belum terkirim. Silakan coba lagi.";
        return;
      }
      form.reset();
      if (feedback) feedback.textContent = "Terima kasih, ucapan Anda berhasil dikirim.";
    });
  };
  library.onerror = () => showStatus("Koneksi buku ucapan gagal dimuat. Coba muat ulang halaman.");
  document.head.appendChild(library);
})();

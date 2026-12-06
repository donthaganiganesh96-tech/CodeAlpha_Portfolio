/* ==========================================
   DONTHAGANI GANESH - PORTFOLIO SCRIPT
========================================== */

// 1. Typing Effect in Hero
const roles = [
    "responsive web experiences.",
    "intelligent RAG & AI systems.",
    "automated n8n agent workflows.",
    "clean, user-first interfaces."
];

const typedEl = document.getElementById("typed-role");
let roleIdx = 0;
let charIdx = 0;
let isDeleting = false;

function typeLoop() {
    const current = roles[roleIdx];
    typedEl.textContent = current.substring(0, charIdx);

    if (!isDeleting && charIdx < current.length) {
        charIdx++;
        setTimeout(typeLoop, 65);
    } else if (!isDeleting && charIdx === current.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1600);
    } else if (isDeleting && charIdx > 0) {
        charIdx--;
        setTimeout(typeLoop, 35);
    } else {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeLoop, 300);
    }
}
typeLoop();

// 2. Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
    const html = document.documentElement;
    const isDark = html.getAttribute("data-theme") === "dark";
    html.setAttribute("data-theme", isDark ? "light" : "dark");
    themeToggle.textContent = isDark ? "🌙" : "☀️";
});

// 3. Mobile Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// 4. Project Category Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;
        projectCards.forEach(card => {
            const matches = filter === "all" || card.dataset.category === filter;
            card.classList.toggle("hidden", !matches);
        });
    });
});

// 5. Interactive Certificate Preview Modal
const certModal = document.getElementById("cert-modal");
const certFrame = document.getElementById("cert-frame");
const certModalTitle = document.getElementById("cert-modal-title");
const certDownloadLink = document.getElementById("cert-download-link");
const closeCertModalBtn = document.getElementById("close-cert-modal");

document.querySelectorAll(".view-cert-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const pdfPath = encodeURI(btn.dataset.cert);
        const title = btn.dataset.title;
        certFrame.src = pdfPath;
        certModalTitle.textContent = title;
        certDownloadLink.href = pdfPath;
        certModal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function closeCertificateModal() {
    certModal.classList.remove("active");
    certFrame.src = "";
    document.body.style.overflow = "";
}

closeCertModalBtn.addEventListener("click", closeCertificateModal);

certModal.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertificateModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && certModal.classList.contains("active")) {
        closeCertificateModal();
    }
});

// 6. Scroll-Spy Active Nav Link
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentId = "";
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 130) {
            currentId = sec.getAttribute("id");
        }
    });

    navAnchors.forEach(a => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
});
// 7. Contact Form Direct-to-WhatsApp Integration
const toastEl = document.getElementById("toast");
function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    setTimeout(() => toastEl.classList.remove("show"), 3000);
}

document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const senderName = document.getElementById("name").value.trim();
    const senderEmail = document.getElementById("email").value.trim();
    const senderMessage = document.getElementById("message").value.trim();

    // Your WhatsApp number with country code (no '+' or spaces)
    const myWhatsAppNumber = "918121790023";

    // Format the message cleanly for WhatsApp
    const formattedText =
        `Hello Ganesh! I visited your portfolio.\n\n` +
        `*Name:* ${senderName}\n` +
        `*Email:* ${senderEmail}\n` +
        `*Message:* ${senderMessage}`;

    const whatsappURL = `https://wa.me/${myWhatsAppNumber}?text=${encodeURIComponent(formattedText)}`;

    showToast(`Opening WhatsApp to send your message, ${senderName}...`);

    // Open WhatsApp in a new tab
    window.open(whatsappURL, "_blank", "noopener");

    e.target.reset();
});

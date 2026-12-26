const modal = document.getElementById("applicationModal");
const applicationForm = document.getElementById("applicationForm");
const successState = document.getElementById("successState");
const certificateType = document.getElementById("certificateType");
const trackingInput = document.getElementById("trackingInput");
const trackingResult = document.getElementById("trackingResult");

function openModal(serviceName) {
  if (serviceName) certificateType.value = serviceName;
  applicationForm.reset();
  certificateType.value = serviceName || "চারিত্রিক সনদ";
  applicationForm.style.display = "block";
  successState.classList.remove("show");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("newApplicationBtn").addEventListener("click", () => openModal());
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("successClose").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => openModal(card.dataset.service));
});

applicationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const number = "NSC-" + String(Math.floor(100000 + Math.random() * 900000));
  document.getElementById("applicationNumber").textContent = number;
  applicationForm.style.display = "none";
  successState.classList.add("show");

  const application = {
    number,
    name: document.getElementById("applicantName").value,
    type: certificateType.value,
    status: "যাচাই করা হচ্ছে",
    date: new Date().toISOString()
  };
  const applications = JSON.parse(localStorage.getItem("citizenApplications") || "[]");
  applications.push(application);
  localStorage.setItem("citizenApplications", JSON.stringify(applications));
});

function trackApplication() {
  const number = trackingInput.value.trim();
  if (!number) {
    trackingResult.textContent = "অনুগ্রহ করে আবেদন নম্বর লিখুন।";
    return;
  }
  const applications = JSON.parse(localStorage.getItem("citizenApplications") || "[]");
  const found = applications.find((item) => item.number.toLowerCase() === number.toLowerCase());
  if (found) {
    trackingResult.innerHTML = `<strong>${found.number}</strong> — ${found.status} · ${found.type}`;
  } else if (/^NSC-\d{6}$/i.test(number)) {
    trackingResult.textContent = "আবেদনটি তথ্যভান্ডারে পাওয়া যায়নি।";
  } else {
    trackingResult.textContent = "অনুগ্রহ করে সঠিক আবেদন নম্বর দিন।";
  }
}

document.getElementById("trackBtn").addEventListener("click", trackApplication);
document.getElementById("trackHeroBtn").addEventListener("click", () => {
  document.getElementById("status").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => trackingInput.focus(), 500);
});
trackingInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") trackApplication();
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.querySelector(".main-nav").classList.toggle("open");
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => document.querySelector(".main-nav").classList.remove("open"));
});

document.querySelectorAll(".lang-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".lang-btn").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.getElementById("loginBtn").addEventListener("click", () => {
  openModal();
});

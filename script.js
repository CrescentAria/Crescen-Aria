document.addEventListener("DOMContentLoaded", () => {
  const memberToggle = document.getElementById("memberToggle");
  const memberPanel = document.getElementById("memberPanel");

  if (memberToggle && memberPanel) {
    memberToggle.addEventListener("click", () => {
      const isOpen = memberToggle.getAttribute("aria-expanded") === "true";
      memberToggle.setAttribute("aria-expanded", String(!isOpen));
      memberPanel.classList.toggle("is-open", !isOpen);
    });
  }

  const menuOpenBtn = document.getElementById("menuOpenBtn");
  const menuCloseBtn = document.getElementById("menuCloseBtn");
  const sideMenu = document.getElementById("sideMenu");
  const menuBackdrop = document.getElementById("menuBackdrop");

  function setMenuOpen(open) {
    if (!sideMenu || !menuBackdrop || !menuOpenBtn) return;
    sideMenu.classList.toggle("is-open", open);
    menuBackdrop.classList.toggle("is-open", open);
    menuOpenBtn.setAttribute("aria-expanded", String(open));
  }

  if (menuOpenBtn) menuOpenBtn.addEventListener("click", () => setMenuOpen(true));
  if (menuCloseBtn) menuCloseBtn.addEventListener("click", () => setMenuOpen(false));
  if (menuBackdrop) menuBackdrop.addEventListener("click", () => setMenuOpen(false));

  document.querySelectorAll(".menu-link").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  const starsContainer = document.getElementById("stars");
  if (starsContainer) {
    const starCount = 36;
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement("span");
      star.className = "star";
      const size = Math.random() * 2.5 + 1;
      star.style.width = size + "px";
      star.style.height = size + "px";
      star.style.top = Math.random() * 100 + "%";
      star.style.left = Math.random() * 100 + "%";
      star.style.animationDelay = (Math.random() * 3.5).toFixed(2) + "s";
      starsContainer.appendChild(star);
    }
  }
});

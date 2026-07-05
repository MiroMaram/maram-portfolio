// =====================================================
// Footer year
// =====================================================
document.getElementById("year").textContent = new Date().getFullYear();

// =====================================================
// Reveal-on-scroll
// =====================================================
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach((el) => revealObserver.observe(el));

// =====================================================
// Rail: scroll-spy + progress fill
// =====================================================
const railNodes = document.querySelectorAll(".rail-node");
const railFill = document.getElementById("railFill");
const sections = Array.from(railNodes).map((node) =>
  document.getElementById(node.dataset.section)
);

function updateRail() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  railFill.style.height = `${Math.min(progress, 100)}%`;

  let activeIndex = 0;
  sections.forEach((section, i) => {
    if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
      activeIndex = i;
    }
  });
  railNodes.forEach((node, i) => node.classList.toggle("active", i === activeIndex));
}
window.addEventListener("scroll", updateRail, { passive: true });
updateRail();

// =====================================================
// Audio intro toggle
// =====================================================
const audioBtn = document.getElementById("audioBtn");
const introAudio = document.getElementById("introAudio");
const audioLabel = audioBtn.querySelector(".audio-label");

audioBtn.addEventListener("click", () => {
  if (introAudio.paused) {
    introAudio.play().catch(() => {
      // File missing or blocked — fail quietly, keep UI honest
      audioLabel.textContent = "Add intro.mp3 to static/audio";
    });
  } else {
    introAudio.pause();
  }
});
introAudio.addEventListener("play", () => {
  audioBtn.setAttribute("aria-pressed", "true");
  audioLabel.textContent = "Pause";
});
introAudio.addEventListener("pause", () => {
  audioBtn.setAttribute("aria-pressed", "false");
  audioLabel.textContent = "Play";
});
introAudio.addEventListener("ended", () => {
  audioBtn.setAttribute("aria-pressed", "false");
  audioLabel.textContent = "♡ Play Me ♡";
});

// =====================================================
// Portfolio tabs
// To swap in real work: replace the .proof-thumb div in
// index.html with <img src="{{ url_for('static', filename='images/your-file.jpg') }}">
// inside the matching tab panel.
// =====================================================
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".tab-panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    panels.forEach((panel) => {
      panel.hidden = panel.id !== tab.dataset.target;
      panel.classList.toggle("active", panel.id === tab.dataset.target);
    });
  });
});

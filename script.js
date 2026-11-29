// ===== หน้าเปิดเว็บ =====
const intro = document.getElementById("intro");
window.addEventListener("load", () => {
  setTimeout(() => {
    intro.classList.add("is-done");
    document.body.classList.remove("is-loading");
    setTimeout(() => intro.classList.add("is-gone"), 1000);
  }, 2200);
});

// ===== เมนูมือถือ =====
const navList = document.getElementById("navList");
document.getElementById("navToggle").addEventListener("click", () => {
  navList.classList.toggle("is-open");
});
navList.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navList.classList.remove("is-open"))
);

// ===== พิมพ์ข้อความวนในหน้าแรก =====
const words = ["เว็บไซต์ HTML", "ภาษา C และ PHP", "ซ่อมคอมพิวเตอร์", "การถ่ายภาพ"];
const typed = document.getElementById("typed");
let w = 0, c = 0, deleting = false;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!deleting && c === word.length) {
    deleting = true;
    return setTimeout(type, 1400);
  }
  if (deleting && c === 0) {
    deleting = false;
    w = (w + 1) % words.length;
  }
  c += deleting ? -1 : 1;
  setTimeout(type, deleting ? 40 : 90);
}
setTimeout(type, 2800);

// ===== เลื่อนแล้วค่อยปรากฏ =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===== เมนูไฮไลต์ตามส่วนที่กำลังดู =====
const links = document.querySelectorAll(".nav__link");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) =>
          l.classList.toggle("active-link", l.getAttribute("href") === "#" + e.target.id)
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

// ===== สไลด์กิจกรรม =====
const track = document.getElementById("track");
const slides = track.children;
const dotsBox = document.getElementById("dots");
let index = 0;

[...slides].forEach((_, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", "รูปที่ " + (i + 1));
  b.addEventListener("click", () => goTo(i));
  dotsBox.appendChild(b);
});

function goTo(i) {
  index = (i + slides.length) % slides.length;
  track.scrollTo({ left: index * track.clientWidth });
}
function updateDots() {
  index = Math.round(track.scrollLeft / track.clientWidth);
  [...dotsBox.children].forEach((d, i) => d.classList.toggle("is-active", i === index));
}
track.addEventListener("scroll", updateDots);
document.getElementById("prev").addEventListener("click", () => goTo(index - 1));
document.getElementById("next").addEventListener("click", () => goTo(index + 1));
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") goTo(index - 1);
  if (e.key === "ArrowRight") goTo(index + 1);
});
updateDots();

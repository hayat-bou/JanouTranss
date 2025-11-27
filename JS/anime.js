ScrollReveal().reveal(".logo-pt1", {
    reset: true,
    distance: "150px",
    duration: 1000,
    origin: "top",
    interval: 10000,
});

ScrollReveal().reveal(".logo-pt2", {
    reset: true,
    distance: "150px",
    duration: 1000,
    origin: "left",
    interval: 500,
});


// SHOW CASE CONTENT AREA ANIMATION
ScrollReveal().reveal(".show-case-anime", {
    reset: true,
    distance: "150px",
    duration: 1000,
    origin: "left",
    interval: 1200,
});

// BANNER SECTION ANIMATION
ScrollReveal().reveal(".banner-title", {
    reset: true,
    distance: "150px",
    duration: 1000,
    origin: "top",
    interval: 1200,
});


// BLOCKS LEFT ANIMATION
ScrollReveal().reveal(".block-left", {
    reset: true,
    distance: "200px",
    duration: 1000,
    origin: "left",
    interval: 1200,
});


// BLOCKS left ANIMATION
ScrollReveal().reveal(".block-right", {
    reset: true,
    distance: "200px",
    duration: 1000,
    origin: "right",
    interval: 1200,
});

// PARTNERS SLIDER ANIMATION
ScrollReveal().reveal(".partners-anime", {
    reset: true,
    distance: "200px",
    duration: 1000,
    origin: "top",
    interval: 1200,
});

ScrollReveal().reveal(".turnOver-slider", {
    reset: true,
    distance: "200px",
    duration: 1000,
    origin: "left",
    interval: 1200,
});

const items = document.querySelectorAll('.actualite_item');

items.forEach(item => {
  const images = item.querySelectorAll('img');
  let index = 0;

  setInterval(() => {
    images.forEach(img => img.style.opacity = 0); // أخفي جميع الصور
    images[index].style.opacity = 1; // ورِّي الصورة الحالية
    index = (index + 1) % images.length; // دير loop
  }, 3000); // كل 3 ثواني تتبدل الصورة
});


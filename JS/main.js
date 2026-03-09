// Start Section-1
// // hamburger icon in header
let menuToggle = document.getElementById("menu-toggle");
let navLinks = document.getElementById("nav-links");
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
});
// // ul lightning in nav
let ulLinks = document.querySelectorAll(".color-a");
ulLinks.forEach(link => {
  link.addEventListener('click', function () {
    ulLinks.forEach(l => l.classList.remove("active"));
    this.classList.add("active");
  });
});
// // button-language
// let langBtn = document.getElementById("lang-btn");
// let langText = document.getElementById("lang-text");
// langBtn.addEventListener('click', () => {
//   langText.textContent = langText.textContent === "Arabic" ? "English" : "Arabic";
// });
// // switch button-Glass to light-mode
let lightSwitch = document.getElementById("modeToggle");
let lightMode = document.body;
if (window.localStorage.getItem("light-mode") === "on") {
  lightMode.classList.add("light-mode");
  lightSwitch.checked = true;
}
lightSwitch.addEventListener("change", () => {
  if (lightSwitch.checked) {
    lightMode.classList.add("light-mode");
    window.localStorage.setItem("light-mode", "on");
  } else {
    lightMode.classList.remove("light-mode");
    window.localStorage.removeItem("light-mode");
  }
});
// //  Code background
(function initCodeBackgroundTypewriterFixed() {
  let container = document.getElementById('code-background');
  let snippets = [
    'console.log("Hi, Mohamed Eltohamy!")',
    'let name="Mohamed Eltohamy";',
    'let visitors=0;',
    'function greet(){return name;}',
    'const skills=["HTML","CSS","JS","React"];',
    'skills.forEach(s=>console.log(s));',
    'setTimeout(()=>console.log("Done"),1000);',
    'document.body.style.background="#18aaff";',
    'let c=0;while(c<10)c++;',
    'const info={n:"Mohamed",r:"Front-end"};',
    'fetch("/api").then(r=>r.json()).then(d=>console.log(d));'
  ];
  let maxVisible = 25;
  let padding = 5; 
  function createCodeLine(snippet) {
    let el = document.createElement('p');
    el.className = 'code-line';
    el.style.top = `${padding + Math.random() * (100 - 2 * padding)}%`;
    el.style.left = `${padding + Math.random() * (90 - 2 * padding)}%`;
    container.appendChild(el);
    let i = 0;
    el.style.opacity = '1';
    let typing = setInterval(() => {
      el.textContent = snippet.slice(0, i+1);
      i++;
      if (i >= snippet.length) {
        clearInterval(typing);
      }
    }, 60);
  }
  let count = 0;
  let interval = setInterval(() => {
    if (count >= maxVisible) {
      clearInterval(interval);
      return;
    }
    let snippet = snippets[Math.floor(Math.random() * snippets.length)];
    createCodeLine(snippet);
    count++;
  }, 1200);
})();
// // canvas sec-1
let canvas = document.getElementById('hero-canvas');
let ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let stars = [];
for (let i = 0; i < 200; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.5,
    speed: Math.random() * 0.5 + 0.2
  });
}
function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#fff"; 
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  });
}
function animateStars() {
  stars.forEach(star => {
    star.y += star.speed;
    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  });
  drawStars();
  requestAnimationFrame(animateStars);
}
drawStars();
animateStars();
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
})
// End Section-1
// ========================================================================== //
// Start Section-2
// // switch centense of front-end
let textElement = document.querySelector(".typing");
let texts = ["Hi, I'm Mohamed Eltohamy", "Front-end developer"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
function typeEffect() {
  let currentText = texts[textIndex];
  if (!isDeleting) {
    textElement.textContent = currentText.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentText.length) {
      setTimeout(() => isDeleting = true, 1000);
    }
  } else {
    textElement.textContent = currentText.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      setTimeout(typeEffect, 500);
      return;
    }
  }
  setTimeout(typeEffect, isDeleting ? 65 : 110);
}
typeEffect();
// End Section-2
// ========================================================================== //
// Start Section-3

// End Section-3
// ========================================================================== //
// Start Section-4

// End Section-4
// ========================================================================== //
// Start Section-5
// // swipper sec-5
let swiper = new Swiper(".mySwiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  slidesPerView: 2,
  spaceBetween: 0,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  coverflowEffect: {
    rotate: 50,
    stretch: 60,
    depth: 300,
    modifier: 1,
    slideShadows: false,
  },
  breakpoints: {
    992: {
      slidesPerView: 2,
    },
    0: {
      slidesPerView: 1,
      coverflowEffect: {
        depth: 4500,
      },
    },
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});
// End Section-5
// ========================================================================== //
// Start Section-7
// // Canvas2 sec-7
function runOrbEffectIndependent(canvas, orbs) {
  if (!canvas) return;
  let orbCtx = canvas.getContext('2d');
  let orbWidth = 0, orbHeight = 0;
  function resizeOrbCanvas() {
    orbWidth = canvas.width = window.innerWidth;
    orbHeight = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeOrbCanvas);
  resizeOrbCanvas();
  function drawSingleOrb(orb, time) {
    let cx = orb.x * orbWidth + Math.sin(time * orb.speed + orb.dx) * 40;
    let cy = orb.y * orbHeight + Math.cos(time * orb.speed + orb.dy) * 40;
    let gradient = orbCtx.createRadialGradient(cx, cy, orb.r * 0.2, cx, cy, orb.r);
    gradient.addColorStop(0, orb.color[0] + 'cc'); 
    gradient.addColorStop(1, orb.color[1] + '00'); 
    orbCtx.save();
    orbCtx.globalAlpha = 0.3;
    orbCtx.globalCompositeOperation = 'lighter';
    orbCtx.beginPath();
    orbCtx.arc(cx, cy, orb.r, 0, Math.PI * 2);
    orbCtx.closePath();
    orbCtx.fillStyle = gradient;
    orbCtx.shadowColor = orb.color[0];
    orbCtx.shadowBlur = 60;
    orbCtx.fill();
    orbCtx.restore();
  }
  function animateOrbs() {
    orbCtx.clearRect(0, 0, orbWidth, orbHeight);
    let currentTime = performance.now() * 0.001;
    orbs.forEach(orb => drawSingleOrb(orb, currentTime));
    requestAnimationFrame(animateOrbs);
  }
  animateOrbs();
}
runOrbEffectIndependent(document.getElementById('orbsCanvas2'), [
  { x: 0.3, y: 0.4, r: 80, color: ['#18aaff', '#000000'], dx: 0.12, dy: 0.09, speed: 1.4 },
  { x: 0.7, y: 0.5, r: 70, color: ['#18aaff', '#18aaff'], dx: -0.09, dy: 0.11, speed: 1.1 },
  { x: 0.5, y: 0.7, r: 70, color: ['#18aaff', '#18aaff'], dx: 0.07, dy: -0.13, speed: 1.2 },
  { x: 0.6, y: 0.3, r: 100, color: ['#18aaff', '#18aaff'], dx: -0.11, dy: 0.08, speed: 1.6 }
]);
// // input in form
let inputs = document.querySelectorAll(".input");
inputs.forEach(input => {
  input.addEventListener("focus", () => {
    input.classList.add("active");
  });
  input.addEventListener("blur", () => {
    if (input.value === "") {
      input.classList.remove("active");
    }
  });
});
// // submet form
let nameInput = document.querySelector("[name='Name']");
let emailInput = document.querySelector("[name='Email']");
let successForm = document.getElementById("form-success")
let fillForm = document.getElementById("form-fill");
document.forms[0].onsubmit = function (e) {
  e.preventDefault();
  if (nameInput.value !== "" && emailInput.value !== "") {
    successForm.style.cssText = " display: block; background-color: #28a745; min-width: 240px;";
    successForm.innerHTML = "Sent Successfully. Thanks!";
  }
  else {
    fillForm.style.cssText = "transform: scale(1) translate(-50%, -150%);"
  }
  setTimeout(() => {
    successForm.style.display = "none";
    fillForm.style.cssText = "transform: scale(0);"
  }, 2500);
  document.forms[0].reset();
};
// // button to scroll to top
let btn = document.querySelector(".btn")
window.onscroll = () => {
  if (window.scrollY >= 300) {
    btn.style.display = "block";
  }
  else {
    btn.style.display = "none";
    
  };
};
btn.onclick = () => {
  window.scrollTo({
    left: 0,
    top: 0,
    behavior: "smooth",
  });
};


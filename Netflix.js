const translations = {
  en: {
    landingTitle: "Unlimited movies, TV shows, and more",
    landingSubtitle: "Watch anywhere. Cancel anytime.",
    landingDescription: "Ready to watch? Enter your email to create or restart your membership.",
    getStarted: "Get Started >",
    servicesTitle: "Trending Now",
    joinTitle: "More Reasons to Join",
    faqTitle: "Frequently Asked Questions",
    signIn: "Sign In"
  },
  fr: {
    landingTitle: "Films, séries TV et bien plus en illimité",
    landingSubtitle: "Regardez partout. Annulez à tout moment.",
    landingDescription: "Prêt à regarder ? Entrez votre e-mail pour commencer ou reprendre votre abonnement.",
    getStarted: "Commencer >",
    servicesTitle: "Tendances actuelles",
    joinTitle: "D'autres raisons de vous abonner",
    faqTitle: "Foire Aux Questions",
    signIn: "Se connecter"
  }
};

const langSelect = document.getElementById('lang');

langSelect.addEventListener('change', function () {
  const selectedLang = langSelect.value;
  const texts = translations[selectedLang];

  // تحديث النصوص حسب اللغة
  document.querySelector('.landing-content h1').textContent = texts.landingTitle;
  document.querySelector('.landing-content h2').textContent = texts.landingSubtitle;
  document.querySelector('.landing-content p').textContent = texts.landingDescription;
  document.querySelector('.get-started').textContent = texts.getStarted;
  document.querySelector('.services-title').textContent = texts.servicesTitle;
  document.querySelector('.join-title').textContent = texts.joinTitle;
  document.querySelector('.questions-title').textContent = texts.faqTitle;
  document.querySelector('.sign-in').textContent = texts.signIn;

  // اتجه النصوص للغة الغربية (يسار فقط)
  document.body.setAttribute('dir', 'ltr');
  document.body.classList.remove('rtl'); // احتياطي لو كان مضاف قبل كده
});







const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');

let currentIndex = 0;

function getVisibleSlides() {
  if (window.innerWidth <= 480) return 1;
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1024) return 2.5;
  return 5;
}

function updateSlider() {
  const slide = document.querySelector('.slide');
  const style = window.getComputedStyle(slide);
  const marginRight = parseFloat(style.marginRight) || 40;
  const slideWidth = slide.offsetWidth + marginRight;

  slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
}

function updateButtons() {
  const visibleSlides = getVisibleSlides();
  
  // إخفاء أو إظهار زرار prev
  if (currentIndex <= 0) {
    prevBtn.style.display = "none";
  } else {
    prevBtn.style.display = "flex";
  }

  // إخفاء أو إظهار زرار next
  if (currentIndex >= slides.length - visibleSlides) {
    nextBtn.style.display = "none";
  } else {
    nextBtn.style.display = "flex";
  }
}

nextBtn.addEventListener('click', () => {
  const visibleSlides = getVisibleSlides();
  if (currentIndex < slides.length - visibleSlides) {
    currentIndex++;
    updateSlider();
    updateButtons();
  }
});

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlider();
    updateButtons();
  }
});

window.addEventListener('resize', () => {
  updateSlider();
  updateButtons();
});

// أول تشغيل
updateSlider();
updateButtons();


// ✅ الجزء الخاص بالأسئلة (Accordion واحد مفتوح في نفس الوقت)

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    // قفل كل الأسئلة قبل فتح السؤال الحالي
    faqItems.forEach(i => {
      i.classList.remove("active");
      i.querySelector(".faq-answer").style.display = "none";
      i.querySelector(".icon").textContent = "+";
    });

    // لو السؤال الحالي مش مفتوح، افتحه
    if (!isActive) {
      item.classList.add("active");
      item.querySelector(".faq-answer").style.display = "block";
      item.querySelector(".icon").textContent = "×";
    }
  });
});


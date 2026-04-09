$(function () {
  /* ==============================
     Header Scroll Effect
     ============================== */
  var $header = $(".header");
  var lastScrollY = 0;

  $(window).on("scroll", function () {
    var scrollY = window.scrollY;
    if (scrollY > 10) {
      $header.addClass("is-scrolled");
    } else {
      $header.removeClass("is-scrolled");
    }
    lastScrollY = scrollY;
  });

  /* ==============================
     Mobile Navigation
     ============================== */
  var $mobileNav = $(".mobile-nav");
  var $mobileOverlay = $(".mobile-nav__overlay");

  $(".mobile-menu-btn").on("click", function () {
    $mobileNav.addClass("is-open");
    $mobileOverlay.addClass("is-open");
    $("body").css("overflow", "hidden");
  });

  function closeMobileMenu() {
    $mobileNav.removeClass("is-open");
    $mobileOverlay.removeClass("is-open");
    $("body").css("overflow", "");
  }

  $(".mobile-nav__close").on("click", closeMobileMenu);
  $mobileOverlay.on("click", closeMobileMenu);

  /* ==============================
     Product Carousel Scroll
     ============================== */
  $(".section__nav-btn--prev").on("click", function () {
    var $track = $(this).closest(".section").find(".products__track");
    var cardWidth = $track.find(".product-card").outerWidth(true);
    $track.scrollLeft($track.scrollLeft() - cardWidth * 2);
  });

  $(".section__nav-btn--next").on("click", function () {
    var $track = $(this).closest(".section").find(".products__track");
    var cardWidth = $track.find(".product-card").outerWidth(true);
    $track.scrollLeft($track.scrollLeft() + cardWidth * 2);
  });

  /* ==============================
     Scroll Fade-In Animation
     ============================== */
  var $fadeElements = $(".fade-in");

  function checkFadeIn() {
    var triggerBottom = window.innerHeight * 0.88;
    $fadeElements.each(function () {
      var rect = this.getBoundingClientRect();
      if (rect.top < triggerBottom) {
        $(this).addClass("is-visible");
      }
    });
  }

  $(window).on("scroll", checkFadeIn);
  checkFadeIn();

  /* ==============================
     Promotion Bar Rotation
     ============================== */
  var promoTexts = [
    '신학기 따끈따끈한 신상 <a href="#" class="promo-bar__link">구매하기</a>',
    '멤버 전용 무료배송 <a href="#" class="promo-bar__link">자세히 보기</a>',
    '대학생 인증하고 10% 할인받기 <a href="#" class="promo-bar__link">인증하기</a>',
  ];
  var promoIndex = 0;
  var $promoText = $(".promo-bar__text");

  setInterval(function () {
    $promoText.css("opacity", 0);
    setTimeout(function () {
      promoIndex = (promoIndex + 1) % promoTexts.length;
      $promoText.html(promoTexts[promoIndex]);
      $promoText.css("opacity", 1);
    }, 300);
  }, 4000);

  $promoText.css("transition", "opacity 0.3s ease");
});

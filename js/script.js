$(document).ready(function() {
  $(".animationLeft").addClass("active");
  $(".animationRight").addClass("active");
})


let sidebar = document.querySelector(".sidebar");
let backdrop = document.querySelector("#backdrop");
let sidebarBtn = document.querySelector(".nav-toggle img");

sidebarBtn.addEventListener("click", ()=>{
  sidebar.classList.toggle("close");
  sidebarBtn.classList.toggle("bx-menu-alt-left");
  backdrop.classList.toggle("sidebar-backdrop");
});

$(".hideBar").on("click", function(){
  $(".sidebar").addClass("close");
  $("#backdrop").removeClass("sidebar-backdrop");
  $(".nav-toggle i").removeClass("bx-menu-alt-left");
  $(".nav-toggle i").addClass("bx-menu");
});


// MENU ACTIVE FUNCTION
$(".submenu-link").on("click", function(){
  $(".submenu-link").removeClass("active");
  $(this).addClass("active");

  $(".menu-link").on("click", function(){
    $(".submenu-link").removeClass("active");
  });
});

$(".menu-link").on("click", function(){
  $(".menu-link").removeClass("active");
  $(this).addClass("active");

  $(".submenu-link").on("click", function(){
    $(".menu-link").removeClass("active");
  });
});

var swiper = new Swiper(".swiperPay", {
  slidesPerGroup: 1,
  loop: true,
  spaceBetween: 20,
  grabCursor: false,
  autoplay: {
      delay: 3000,
  },
  breakpoints: {
      800: {
          slidesPerView: 2,
          centeredSlides: false,
      },
      500: {
          slidesPerView: 1.5,
          centeredSlides: false,
      },
  },
});

var tl = gsap.timeline();

tl.from(".textUp", 1.8, {
  y: 100,
  ease: "power4.out",
  delay: 1,
  skewY: 7,
  stagger: {
      amount: 0.3
  }
})

const button1 = document.querySelector(".btn-1");
button1.addEventListener("click", function () {
  document.getElementById("nav1").classList.toggle("active");
  document.getElementById("imagepos").classList.toggle("active");
  document.getElementById("image1").classList.toggle("active");
});
const button2 = document.querySelector(".btn-2");
button2.addEventListener("click", function () {
  document.getElementById("nav2").classList.toggle("active");
  document.getElementById("imagepos2").classList.toggle("active");
  document.getElementById("image2").classList.toggle("active");
});

const burger = document.querySelector(".burger");
burger.addEventListener("click", function () {
  document.getElementById("menu").classList.toggle("active");
});

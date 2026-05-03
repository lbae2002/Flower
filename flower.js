document.querySelectorAll('.ul1 a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const id = this.getAttribute('href');
    document.querySelector(id).scrollIntoView({
      behavior: 'smooth'
    });
  });
});




const btn = document.getElementById("topBtn");

// afficher le bouton quand on descend
window.onscroll = function () {
  btn.style.display = window.scrollY > 200 ? "block" : "none";
};

// remonter en haut
btn.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};
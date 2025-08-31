// Simple animation on scroll

window.addEventListener("scroll", () => {

  const sections = document.querySelectorAll("section");

  sections.forEach(sec => {

    const position = sec.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {

      sec.classList.add("visible");

    }

  });

});
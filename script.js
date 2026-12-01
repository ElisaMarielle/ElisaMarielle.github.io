document.addEventListener("DOMContentLoaded", () => {
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll("nav a")];

  const updateActiveLink = () => {
    let current = "";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) current = section.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  // Impede que os links de projeto ainda não configurados levem ao topo.
  document.querySelectorAll('.project-link[href="#"]').forEach(link => {
    link.addEventListener("click", event => event.preventDefault());
  });
});

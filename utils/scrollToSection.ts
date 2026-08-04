"use client";

export const scrollToSection = (id: string) => {
  const element = document.getElementById(id);

  if (!element) return;

  const navbarHeight = 85; // Adjust if your navbar height changes

  const y =
    element.getBoundingClientRect().top +
    window.pageYOffset -
    navbarHeight;

  window.scrollTo({
    top: y,
    behavior: "smooth",
  });
};
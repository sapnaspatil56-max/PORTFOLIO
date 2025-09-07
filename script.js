// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Resume upload handling
const resumeForm = document.getElementById("resume-form");
if (resumeForm) {
  resumeForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const fileInput = document.getElementById("resume-file");
    if (fileInput.files.length > 0) {
      const file = fileInput.files[0];
      // Here you would typically handle the file upload to a server
      alert("Resume uploaded successfully!");
    } else {
      alert("Please select a file to upload.");
    }
  });
}

// Contact form handling
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    // Here you would typically handle the form submission to a server
    alert("Message sent successfully!");
    contactForm.reset();
  });
}

// Add animation to skill items
const skillItems = document.querySelectorAll(".skill-item");
skillItems.forEach((item) => {
  item.addEventListener("mouseenter", function () {
    this.style.transform = "scale(1.1)";
    this.style.transition = "transform 0.3s ease";
  });

  item.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1)";
  });
});

// Add scroll reveal animation
window.addEventListener("scroll", function () {
  const sections = document.querySelectorAll("section");
  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (sectionTop < windowHeight * 0.75) {
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }
  });
});

// Initialize sections with opacity 0
document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(20px)";
  section.style.transition = "opacity 0.5s ease, transform 0.5s ease";
});
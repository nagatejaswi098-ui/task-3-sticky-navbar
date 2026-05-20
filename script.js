const navbar = document.getElementById("navbar");

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-link");

const hamburger = document.getElementById("hamburger");

const navMenu = document.querySelector(".nav-links");

/* Navbar Background Change */

window.addEventListener("scroll",()=>{

  if(window.scrollY > 50){

    navbar.classList.add("scrolled");

  }
  else{

    navbar.classList.remove("scrolled");

  }

});

/* Active Section Highlight */

const observer = new IntersectionObserver((entries)=>{

  entries.forEach((entry)=>{

    if(entry.isIntersecting){

      navLinks.forEach((link)=>{

        link.classList.remove("active");

      });

      const id = entry.target.getAttribute("id");

      document
      .querySelector(`.nav-links a[href="#${id}"]`)
      .classList.add("active");

      entry.target.classList.add("show");

    }

  });

},{
  threshold:0.5,
});

/* Observe Sections */

sections.forEach((section)=>{

  observer.observe(section);

});

/* Hamburger Menu */

hamburger.addEventListener("click",()=>{

  navMenu.classList.toggle("active");

});

/* Close Menu After Click */

navLinks.forEach((link)=>{

  link.addEventListener("click",()=>{

    navMenu.classList.remove("active");

  });

});

/* Accessibility */

document.addEventListener("keydown",(e)=>{

  if(e.key === "Escape"){

    navMenu.classList.remove("active");

  }

});
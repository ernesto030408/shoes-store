/// <reference types="gsap" />
gsap.registerPlugin(SplitText)
gsap.registerPlugin(ScrollTrigger)

////////////////////////////////////
const splittext = new SplitText(".titulo", {
   type: "chars"
})
gsap.from(splittext.chars, {
   duration: 1,
   opacity: 0,
   filter: "blur(7px)",
   y: 10,
   stagger: 0.2
})
gsap.from(".a", {
   duration: 2,
   opacity: 0,
   filter: "blur(7px)",
   stagger: 0.2
})

gsap.to(".titulo", {
   scale: 1.2,
   duration: 0.2,
   opacity: 0,
   scrollTrigger: {
      scrub: true,
      start: "start",
      end: "center center",

   }
})
gsap.from(".box", {
   duration: 1.5,
   opacity: 0,
   scale: 0.9,
   y: 30,
   ease: "back.out",
   stagger: 0.15,
   scrollTrigger: {
      end: "center center",
   }
});

///////////////////////////////////////////
const dialog = document.getElementById("myDialog");
const sizeItems = document.querySelectorAll(".text ul li");
const boxes = document.querySelectorAll(".box");
let selectedSize = null;

// ==========================================
// MODAL TIMELINE ANIMATIONS
// ==========================================
function playModalTimeline() {
   // Crear timeline para el modal
   const modalTimeline = gsap.timeline();
   
   
   // Animación de la imagen del producto (entrada desde abajo con rotación)
   modalTimeline.from(".modal .container .modal-img", {
      opacity: 0,
      y: 60,
      scale: 0.8,
      duration: 0.6,
      ease: "back.out"
   }, 0.2);
   
   // Animación interna de la imagen
   modalTimeline.from("#imagen-shoes", {
      opacity: 0,
      scale: 0.7,
      rotation: -10,
      duration: 0.5,
      ease: "back.out"
   }, 0.4);
   
   // Animación del contenedor de texto (slide desde la derecha)
   modalTimeline.from(".modal .container .text", {
      opacity: 0,
      y: -10,
      duration: 0.6,
      ease: "power2.out"
   }, 0.3);
   
   // Animación del h2 (fade + slide)
   modalTimeline.from(".modal .container .text h2", {
      opacity: 0,
      y: -20,
      duration: 0.4,
      ease: "back.out"
   }, 0.6);
   
   // Animación del párrafo descriptivo
   modalTimeline.from(".modal .container .text span", {
      opacity: 0,
      y: 15,
      duration: 0.4,
      ease: "power2.out"
   }, 0.75);
   
   // Animación de la sección de tallas (escala + fade)
   modalTimeline.from(".sizes-section", {
      opacity: 0,
      scale: 0.9,
      y: 20,
      duration: 0.4,
      ease: "back.out"
   }, 0.85);
   
   // Animación del botón (fromTo - entrada explícita)
   modalTimeline.fromTo(".btn-modal", 
      {
         opacity: 0,
         scale: 0.6,
         y: 20
      },
      {
         opacity: 1,
         scale: 1,
         y: 10,
         duration: 0.5,
         ease: "back.out"
      }, 1.0);
   
   
   
  
}

boxes.forEach(box => {
   box.addEventListener("click", function () {
      const img = this.dataset.img
      const name = this.dataset.name
      document.getElementById("imagen-shoes").src = img;
      document.querySelector("#modal-name h2").textContent = name;
      dialog.showModal()

      sizeItems.forEach(item => item.classList.remove("selected"));
      selectedSize = null;
      
      // Reproducir timeline cuando se abre el modal
      playModalTimeline();
   })

})


sizeItems.forEach(item => {
   item.addEventListener("click", function () {
      sizeItems.forEach(i => i.classList.remove("selected"));
      this.classList.add("selected");
      selectedSize = this.dataset.size;
      
      
      
      // Animar la imagen cuando se selecciona talla
      gsap.to("#imagen-shoes", {
         scale: 1.08,
         duration: 0.4,
         ease: "back.out"
      });
   });
});



// ==========================================
// SIDEBAR MOBILE FUNCTIONALITY
// ==========================================
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const closeSidebar = document.getElementById('closeSidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
const closeModalBtn = document.getElementById("closeModalBtn");
// Abrir sidebar
hamburger.addEventListener('click', () => {
   sidebar.classList.add('active');
   sidebarOverlay.classList.add('active');
   hamburger.classList.add('active');
   document.body.style.overflow = 'hidden';
});

// Cerrar sidebar
const closeSidebarMenu = () => {
   sidebar.classList.remove('active');
   sidebarOverlay.classList.remove('active');
   hamburger.classList.remove('active');
   document.body.style.overflow = '';
};

closeSidebar.addEventListener('click', closeSidebarMenu);
sidebarOverlay.addEventListener('click', closeSidebarMenu);

// Cerrar al hacer click en un link
sidebarLinks.forEach(link => {
   link.addEventListener('click', closeSidebarMenu);
});

// Cerrar con tecla ESC
document.addEventListener('keydown', (e) => {
   if (e.key === 'Escape' && sidebar.classList.contains('active')) {
      closeSidebarMenu();
   }
});


   closeModalBtn.addEventListener("click", (e) => {
        e.preventDefault();
        dialog.close();
        document.body.style.overflow = '';
    });

// ==========================================
// FOOTER ANIMATIONS WITH GSAP
// ==========================================

// Animar elementos del footer al scrollear
gsap.from(".footer-section", {
   scrollTrigger: {
      trigger: "footer",
      start: "top 80%",
      end: "top 20%",
      scrub: true,
   },
   opacity: 0,
   y: 40,
   stagger: 0.1,
   duration: 1
});

// Animación de los social icons en hover
const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach(icon => {
   icon.addEventListener('mouseenter', function() {
      gsap.to(this, {
         duration: 0.4,
         scale: 1.1,
         y: -6,
         ease: "back.out"
      });
   });
   
   icon.addEventListener('mouseleave', function() {
      gsap.to(this, {
         duration: 0.3,
         scale: 1,
         y: 0,
         ease: "power2.out"
      });
   });
});

// Animación de los enlaces del footer
const footerLinks = document.querySelectorAll('.footer-links li a');
footerLinks.forEach(link => {
   link.addEventListener('mouseenter', function() {
      gsap.to(this, {
         duration: 0.3,
         x: 8,
         color: '#FF6B6B',
         ease: "power2.out"
      });
   });
   
   link.addEventListener('mouseleave', function() {
      gsap.to(this, {
         duration: 0.3,
         x: 0,
         color: '#b0b0b0',
         ease: "power2.out"
      });
   });
});

// Animación del botón de newsletter
const submitBtn = document.querySelector('.newsletter-form button');
if(submitBtn) {
   submitBtn.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Crear un pulso visual
      gsap.to(this, {
         duration: 0.1,
         scale: 0.95,
         yoyo: true,
         repeat: 1,
         ease: "power2.inOut"
      });
      
      // Animar el input
      gsap.to('.newsletter-form input', {
         duration: 0.3,
         borderColor: '#FF6B6B',
         boxShadow: '0 0 20px rgba(255, 107, 107, 0.5)',
         ease: "power2.out"
      });
      
      // Mostrar mensaje de éxito (opcional)
      console.log('Newsletter subscription submitted!');
   });
}

// Animación del divider del footer
gsap.from(".footer-divider", {
   scrollTrigger: {
      trigger: ".footer-bottom",
      start: "top 90%",
   },
   width: 0,
   duration: 1.2,
   ease: "power2.out"
});

// Animar títulos del footer
const footerTitles = document.querySelectorAll('.footer-title, .footer-subtitle');
footerTitles.forEach(title => {
   gsap.from(title, {
      scrollTrigger: {
         trigger: title,
         start: "top 85%",
      },
      opacity: 0,
      x: -30,
      duration: 0.8,
      ease: "power2.out"
   });
});
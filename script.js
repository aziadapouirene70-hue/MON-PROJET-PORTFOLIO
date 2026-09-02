/* ==========================================================================
   PORTFOLIO SCRIPTS - AZIADAPOU Ayité Iréné
   Gestion des interactions, animations au scroll et formulaire
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Année dynamique dans le pied de page
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Menu Mobile (Hamburger)
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    const allNavLinks = document.querySelectorAll(".nav-link");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navLinks.classList.toggle("open");
            document.body.style.overflow = navLinks.classList.contains("open") ? "hidden" : "";
        });

        // Fermer le menu lors du clic sur un lien
        allNavLinks.forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navLinks.classList.remove("open");
                document.body.style.overflow = "";
            });
        });
    }

    // 3. Effet d'ombre sur le Header lors du scroll
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 4. Activation des liens de navigation au défilement (Scrollspy)
    const sections = document.querySelectorAll("section[id]");

    function updateActiveNav() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute("id");
            const targetLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

            if (targetLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    targetLink.classList.add("active");
                } else {
                    targetLink.classList.remove("active");
                }
            }
        });
    }

    window.addEventListener("scroll", updateActiveNav);

    // 5. Gestion du Formulaire de Contact avec validation moderne
    const contactForm = document.getElementById("contactForm");
    const confirmation = document.getElementById("confirmation");
    const submitBtn = document.getElementById("submitBtn");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const nom = document.getElementById("nom").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            // Validation basique
            if (!nom || !email || !message) {
                showConfirmation("Veuillez remplir tous les champs obligatoires (*).", "error");
                return;
            }

            // Validation e-mail avec regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showConfirmation("Veuillez entrer une adresse e-mail valide.", "error");
                return;
            }

            // État de chargement sur le bouton
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Envoi en cours...';
            submitBtn.disabled = true;

            // Simulation d'envoi réseau (1.2s)
            setTimeout(() => {
                showConfirmation(`✨ Merci <strong>${nom}</strong> ! Votre message a bien été envoyé avec succès. Je vous répondrai dans les plus brefs délais.`, "success");
                
                // Réinitialisation du formulaire et bouton
                contactForm.reset();
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;

                // Disparition automatique du message après 6 secondes
                setTimeout(() => {
                    confirmation.className = "confirmation-box";
                    confirmation.innerHTML = "";
                }, 6000);
            }, 1200);
        });
    }

    function showConfirmation(messageHtml, type) {
        if (!confirmation) return;
        confirmation.className = `confirmation-box ${type}`;
        confirmation.innerHTML = messageHtml;
    }

    // 6. Animation subtile d'apparition au scroll (Intersection Observer)
    const animatedElements = document.querySelectorAll(".skill-card, .project-card, .highlight-card, .about-card");
    
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: "0px 0px -40px 0px"
        });

        animatedElements.forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(24px)";
            el.style.transition = "opacity 0.6s ease, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
            observer.observe(el);
        });
    }

});

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // 2. Preloader Removal
    const preloader = document.getElementById("preloader");
    if (preloader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                preloader.style.opacity = "0";
                preloader.style.visibility = "hidden";
            }, 600); // Slight delay for visual perfection
        });
        
        // Safety timeout in case window load event is delayed
        setTimeout(() => {
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
        }, 3000);
    }

    // 3. Mobile Navigation Menu Toggle
    const mobileToggle = document.querySelector(".mobile-nav-toggle");
    const navLinksContainer = document.querySelector(".nav-links");
    const navLinks = document.querySelectorAll(".nav-link");

    if (mobileToggle && navLinksContainer) {
        mobileToggle.addEventListener("click", () => {
            const isOpen = mobileToggle.classList.toggle("open");
            navLinksContainer.classList.toggle("open", isOpen);
            document.body.style.overflow = isOpen ? "hidden" : "";
        });

        // Close mobile nav when clicking a link
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileToggle.classList.remove("open");
                navLinksContainer.classList.remove("open");
                document.body.style.overflow = "";
            });
        });
    }

    // 4. Sticky Header State on Scroll
    const header = document.querySelector("header");
    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };
    window.addEventListener("scroll", handleHeaderScroll);
    handleHeaderScroll(); // Trigger immediately in case page is refreshed while scrolled

    // 5. Active Link Highlighting on Scroll & Scroll Reveal Animation
    const sections = document.querySelectorAll("section");
    const scrollRevealElements = document.querySelectorAll(".scroll-reveal");

    // Intersection Observer for Scroll Reveal
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Stop observing once animation triggered for better performance
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    scrollRevealElements.forEach(el => revealObserver.observe(el));

    // Scroll listener for active link highlighting
    const highlightActiveLink = () => {
        let currentSectionId = "";
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    };
    window.addEventListener("scroll", highlightActiveLink);
    highlightActiveLink();

    // 6. Contact Form Submission (Mock Handler with Premium Feedback)
    const contactForm = document.getElementById("portfolio-contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Disable submit button and show loading state
            const submitBtn = contactForm.querySelector("button[type='submit']");
            const originalBtnHTML = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending Message...</span> <div class="btn-spinner"></div>`;

            // Style mock spinner inside CSS or inline for simple loading demonstration
            const spinnerStyle = document.createElement("style");
            spinnerStyle.innerHTML = `
                .btn-spinner {
                    width: 16px;
                    height: 16px;
                    border: 2px solid rgba(255,255,255,0.3);
                    border-top: 2px solid white;
                    border-radius: 50%;
                    animation: btnSpin 0.8s linear infinite;
                    display: inline-block;
                }
                @keyframes btnSpin {
                    100% { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(spinnerStyle);

            // Fetch input values for custom response details
            const name = document.getElementById("form-name").value;

            // Simulate server network delay
            setTimeout(() => {
                // Reset submit button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
                spinnerStyle.remove();

                // Display success message
                formFeedback.classList.remove("hidden", "error");
                formFeedback.classList.add("success");
                formFeedback.innerText = `Thank you, ${name}! Your inquiry has been sent successfully. I will get back to you shortly.`;

                // Reset form inputs
                contactForm.reset();

                // Hide success message after 5 seconds
                setTimeout(() => {
                    formFeedback.classList.add("hidden");
                }, 5000);
            }, 1800);
        });
    }

    // 7. Interactive project card hover effect (Dynamic Glow Accents)
    const projectCards = document.querySelectorAll(".project-card");
    projectCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element
            
            // Set css variables for gradient tracking
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });
});

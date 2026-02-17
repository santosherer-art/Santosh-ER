// Poems Data
const poems = [
    {
        id: 1,
        title: "പരിഭവം",
        content: `കൽപ്പടവിലെവിടെയോ 

കാട്ടു പൂവായി വിരിഞ്ഞ

എന്നെ തിരഞ്ഞെന്തിനു നീ വന്നു 



എന്തിനെന്നെ പ്രണയിച്ചു 

എന്തിനെന്നെ ഇക്കിളിപ്പെടുത്തി 

എന്തിനെന്റെ  മധു നുകർന്നു 

എങ്കിലും പരിഭവം ഇല്ലെനിക്കിന്നോളം 



പരിഭവമൊന്നുമാത്രം 

ഒരു വാക്കുപോലും മൊഴിയാതെ 

ഞാൻ പോലുമറിയാതെ 

എന്നിലെ പൂമ്പൊടികൾ

അടർത്തിയെടുത്തു

കടന്നു കളഞ്ഞ കരിവണ്ടേ  

നിന്നോട് മാത്രം`
    },
    // Add more poems here
];

document.addEventListener('DOMContentLoaded', () => {

    // --- Render Poems ---
    const poemsGrid = document.getElementById('poems-grid');
    const modal = document.getElementById('poem-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal');

    if (poemsGrid) {
        poems.forEach(poem => {
            const card = document.createElement('div');
            card.className = 'poem-card';
            card.innerHTML = `
                <div>
                    <h3 class="poem-title">${poem.title}</h3>
                    <div class="poem-preview">${poem.content}</div>
                </div>
                <div class="read-btn">
                    Read Full Poem <i class="fas fa-arrow-right"></i>
                </div>
            `;

            // Open Modal Event
            card.addEventListener('click', () => {
                modalTitle.textContent = poem.title;
                modalBody.innerText = poem.content; // innerText preserves newlines
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });

            poemsGrid.appendChild(card);
        });
    }

    // --- Modal Logic ---
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // --- Mobile Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when link is clicked
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    // Offset for fixed header
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // --- Scroll Reveal Animation ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-text').forEach(el => {
        observer.observe(el);
    });
});

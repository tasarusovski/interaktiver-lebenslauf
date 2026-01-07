// Smooth Scroll zu Sektionen
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Toggle Details für Education Items (Ein-/Ausblenden)
function toggleDetails(detailId) {
    const details = document.getElementById(detailId);
    const icon = document.getElementById('icon-' + detailId);
    
    if (details && icon) {
        // Toggle active class
        details.classList.toggle('active');
        icon.classList.toggle('rotated');
        
        // Animation für bessere UX
        if (details.classList.contains('active')) {
            details.style.maxHeight = details.scrollHeight + 'px';
        } else {
            details.style.maxHeight = '0';
        }
    }
}

// Form Submit Handler
function handleSubmit(event) {
    event.preventDefault();
    
    // Formular-Daten auslesen
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Validierung
    if (name && email && message) {
        // Hier könnte eine echte Formular-Übermittlung stattfinden
        // Für die Demonstration zeigen wir nur eine Erfolgsmeldung
        alert('Vielen Dank für Ihre Nachricht, ' + name + '! Ich werde mich bald bei Ihnen melden.');
        
        // Formular zurücksetzen
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('message').value = '';
    } else {
        alert('Bitte füllen Sie alle Felder aus.');
    }
}

// Scroll-Animation für Cards 
function animateOnScroll() {
    const cards = document.querySelectorAll('.glass-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}


// Parallax-Effekt für den Hintergrund
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const background = document.querySelector('.background');
    
    if (background) {
        background.style.transform = 'scale(1.1) translateY(' + (scrolled * 0.3) + 'px)';
    }
});
// Initialisierung beim Laden der Seite
document.addEventListener('DOMContentLoaded', function() {
    // Scroll-Animationen aktivieren
    animateOnScroll();
    
    // Alle Education Details initial geschlossen
    const allDetails = document.querySelectorAll('.education-details');
    allDetails.forEach(detail => {
        detail.style.maxHeight = '0';
    });
    
    console.log('Lebenslauf-Website erfolgreich geladen!');
});

// Keyboard Navigation (Barrierefreiheit)
document.addEventListener('keydown', function(event) {
    // ESC-Taste schließt alle geöffneten Details
    if (event.key === 'Escape') {
        const openDetails = document.querySelectorAll('.education-details.active');
        openDetails.forEach(detail => {
            detail.classList.remove('active');
            detail.style.maxHeight = '0';
            
            const detailId = detail.id;
            const icon = document.getElementById('icon-' + detailId);
            if (icon) {
                icon.classList.remove('rotated');
            }
        });
    }
});

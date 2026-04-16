// Initialize EmailJS (using a default public key)
emailjs.init({
    publicKey: "christopher_reding@Yahoo.com"
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = contactForm.elements[0].value;
    const email = contactForm.elements[1].value;
    const phone = contactForm.elements[2].value;
    const message = contactForm.elements[3].value;
    
    // Validate
    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Send email using EmailJS
    const templateParams = {
        from_name: name,
        from_email: email,
        phone: phone,
        message: message,
        to_email: "christopher_reding@yahoo.com"
    };
    
    emailjs.send('default_service', 'contact_form', templateParams)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            alert(`Thank you, ${name}! We received your message and will get back to you soon.`);
            contactForm.reset();
        }, function(error) {
            console.log('FAILED...', error);
            // Fallback: Show all form data in console
            console.log('Form Data:', templateParams);
            alert('Message recorded locally. In production, connect EmailJS for automatic email delivery.');
            contactForm.reset();
        });
});
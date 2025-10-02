// Smooth scroll para links internos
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

// Formulário de contato
document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        social: document.getElementById('social').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toLocaleString('pt-BR'),
        source: 'Google Ads - Campanha Videoclipes IA'
    };

    // Enviar para FormSubmit.co (serviço gratuito de formulários)
    try {
        const response = await fetch('https://formsubmit.co/ajax/contact@titaniofilms.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            // Esconder formulário e mostrar mensagem de sucesso
            document.getElementById('contactForm').style.display = 'none';
            document.getElementById('formSuccess').style.display = 'block';

            // Google Analytics Event (se configurado)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit', {
                    'event_category': 'Lead',
                    'event_label': 'Videoclipe IA'
                });
            }

            // Facebook Pixel Event (se configurado)
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead');
            }
        } else {
            alert('Erro ao enviar mensagem. Por favor, tente novamente ou entre em contato diretamente pelo email: contact@titaniofilms.com');
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao enviar mensagem. Por favor, tente novamente ou entre em contato diretamente pelo email: contact@titaniofilms.com');
    }
});

// Animação de entrada dos elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animação aos cards
document.querySelectorAll('.benefit-card, .portfolio-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

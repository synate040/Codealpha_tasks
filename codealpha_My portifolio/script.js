// ==================== Theme Toggle ====================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const theme = body.getAttribute('data-theme');
    const newTheme = theme === 'light' ? 'dark' : 'light';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ==================== Mobile Navigation ====================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when clicking on a nav link
navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// ==================== Header Scroll Effect ====================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ==================== Active Navigation Link ====================
const sections = document.querySelectorAll('section');

function setActiveLink() {
    let current = '';
    const scrollPosition = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', setActiveLink);

// ==================== Smooth Scrolling ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== High School Levels Accordion ====================
const levelHeaders = document.querySelectorAll('.level-header');

levelHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const levelContent = header.nextElementSibling;
        const isActive = header.classList.contains('active');
        
        // Toggle current level
        if (isActive) {
            header.classList.remove('active');
            levelContent.classList.remove('active');
        } else {
            header.classList.add('active');
            levelContent.classList.add('active');
        }
    });
});

// ==================== Skills Accordion ====================
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const accordionContent = header.nextElementSibling;
        const isActive = header.classList.contains('active');
        
        // Close all accordions
        accordionHeaders.forEach(h => {
            h.classList.remove('active');
            h.nextElementSibling.classList.remove('active');
        });
        
        // Open clicked accordion if it wasn't active
        if (!isActive) {
            header.classList.add('active');
            accordionContent.classList.add('active');
            
            // Animate progress bars when accordion opens
            const progressBars = accordionContent.querySelectorAll('.progress-fill');
            setTimeout(() => {
                progressBars.forEach(bar => {
                    const progress = bar.getAttribute('data-progress');
                    bar.style.width = progress + '%';
                });
            }, 100);
        }
    });
});

// Open first accordion by default
if (accordionHeaders.length > 0) {
    accordionHeaders[0].click();
}

// ==================== Skill Progress Bars Animation ====================
const progressBars = document.querySelectorAll('.progress-fill');

function animateProgressBars() {
    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        const barPosition = bar.getBoundingClientRect().top;
        const screenPosition = window.innerHeight;
        
        if (barPosition < screenPosition) {
            bar.style.width = progress + '%';
        }
    });
}

window.addEventListener('scroll', animateProgressBars);
window.addEventListener('load', animateProgressBars);

// ==================== Certificate Modal ====================
const certModal = document.getElementById('certModal');
const closeCertModal = document.getElementById('closeCertModal');
const certImage = document.getElementById('certImage');
const certViewer = document.getElementById('certViewer');
const certModalTitle = document.getElementById('certModalTitle');
const certLoadError = document.getElementById('certLoadError');
const viewCertButtons = document.querySelectorAll('.view-cert');
const downloadCertButtons = document.querySelectorAll('.download-cert');

// View certificate
viewCertButtons.forEach(button => {
    button.addEventListener('click', () => {
        const certFile = button.getAttribute('data-cert-file');
        const certName = button.getAttribute('data-cert-name');
        
        // Set modal title
        certModalTitle.textContent = certName;
        
        // Hide all viewers first
        certImage.style.display = 'none';
        certViewer.style.display = 'none';
        certLoadError.style.display = 'none';
        
        // Check file extension
        const fileExtension = certFile.split('.').pop().toLowerCase();
        
        if (fileExtension === 'pdf') {
            // Show PDF in iframe
            certViewer.src = certFile;
            certViewer.style.display = 'block';
            
            // Handle load errors
            certViewer.onerror = () => {
                certViewer.style.display = 'none';
                certLoadError.style.display = 'block';
            };
        } else if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(fileExtension)) {
            // Show image
            certImage.src = certFile;
            certImage.style.display = 'block';
            
            // Handle load errors
            certImage.onerror = () => {
                certImage.style.display = 'none';
                certLoadError.style.display = 'block';
            };
        } else {
            // Unsupported format
            certLoadError.style.display = 'block';
        }
        
        // Open modal
        certModal.classList.add('active');
        body.style.overflow = 'hidden';
    });
});

// Close modal
closeCertModal.addEventListener('click', () => {
    certModal.classList.remove('active');
    body.style.overflow = '';
    certViewer.src = ''; // Clear iframe
});

// Close modal when clicking outside
certModal.addEventListener('click', (e) => {
    if (e.target === certModal) {
        certModal.classList.remove('active');
        body.style.overflow = '';
        certViewer.src = ''; // Clear iframe
    }
});

// Download certificate
downloadCertButtons.forEach(button => {
    button.addEventListener('click', () => {
        const certFile = button.getAttribute('data-cert-file');
        const certName = button.getAttribute('data-cert-name');
        
        // Create a temporary link to download
        const link = document.createElement('a');
        link.href = certFile;
        link.download = certName;
        link.target = '_blank'; // Open in new tab if download doesn't work
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Show success message
        showNotification('Certificate download started!');
    });
});

// ==================== Download CV ====================
const downloadCVButton = document.getElementById('downloadCV');

downloadCVButton.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Replace with your actual CV file path
    const cvUrl = 'path/to/your/cv.pdf'; // Update this with your CV file path
    
    // For demo purposes, we'll show an alert
    showNotification('CV download will start shortly!');
    
    // Uncomment below when you have an actual CV file
    /*
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'Your_Name_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    */
});

// ==================== Contact Form ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    console.log('Form Data:', formData);
    
    // Show success message
    showNotification('Thank you for your message! I will get back to you soon.');
    
    // Reset form
    contactForm.reset();
});

// ==================== Scroll Animations ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.project-card, .cert-card, .stat-card, .hobby-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ==================== Notification System ====================
function showNotification(message) {
    // Check if notification already exists
    let notification = document.querySelector('.notification');
    
    if (!notification) {
        notification = document.createElement('div');
        notification.className = 'notification';
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            z-index: 9999;
            font-weight: 600;
            animation: slideInRight 0.3s ease;
            max-width: 300px;
        `;
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.style.display = 'block';
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        document.head.appendChild(style);
    }
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.style.display = 'none';
        }, 300);
    }, 3000);
}

// ==================== Back to Top Button ====================
const backToTop = document.createElement('button');
backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTop.className = 'back-to-top';
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== Profile Image Click ====================
const profileImg = document.getElementById('profileImg');

profileImg.addEventListener('click', () => {
    // You can add functionality to change profile picture
    console.log('Profile image clicked');
    showNotification('Click to upload a new profile picture!');
});

// ==================== Dynamic Year in Footer ====================
const currentYear = new Date().getFullYear();
const footerText = document.querySelector('.footer-bottom p:first-child');
if (footerText) {
    footerText.textContent = `© ${currentYear} Roben Synate - Computer Science Student. All rights reserved.`;
}

// ==================== Typing Effect (Optional) ====================
function typeEffect(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ==================== Parallax Effect ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.home-section');
    
    parallaxElements.forEach(element => {
        const speed = 0.3;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// ==================== Card Tilt Effect (Advanced) ====================
const cards = document.querySelectorAll('.project-card, .cert-card, .hobby-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ==================== Preload Images ====================
function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const src = img.getAttribute('src');
        if (src) {
            const image = new Image();
            image.src = src;
        }
    });
}

preloadImages();

// ==================== Resize Handler ====================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    }, 250);
});

// ==================== Loading Animation ====================
window.addEventListener('load', () => {
    // Add loaded class to body for animations
    body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        animateProgressBars();
    }, 500);
    
    console.log('Portfolio loaded successfully!');
});

// ==================== Keyboard Navigation ====================
document.addEventListener('keydown', (e) => {
    // Close modal on Escape key
    if (e.key === 'Escape') {
        if (certModal.classList.contains('active')) {
            certModal.classList.remove('active');
            body.style.overflow = '';
        }
        
        // Close mobile menu
        if (navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    }
});

// ==================== Copy Email on Click ====================
const emailElements = document.querySelectorAll('.contact-item p');

emailElements.forEach(element => {
    if (element.textContent.includes('@')) {
        element.style.cursor = 'pointer';
        element.addEventListener('click', () => {
            navigator.clipboard.writeText(element.textContent).then(() => {
                showNotification('Email copied to clipboard!');
            });
        });
    }
});

// ==================== Add Hover Sound Effect (Optional) ====================
function playHoverSound() {
    // Uncomment to add sound effects
    // const audio = new Audio('path/to/hover-sound.mp3');
    // audio.volume = 0.1;
    // audio.play();
}

// ==================== Stats Counter Animation ====================
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(element) {
    const target = element.textContent;
    const number = parseInt(target);
    
    if (isNaN(number)) return;
    
    const duration = 2000;
    const step = number / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= number) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Observe stat numbers for animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// ==================== Initialize All Features ====================
document.addEventListener('DOMContentLoaded', () => {
    // Set initial active link
    setActiveLink();
    
    console.log('🚀 Portfolio initialized successfully!');
    console.log('✨ All features loaded');
    console.log('💼 Ready to showcase your work!');
});

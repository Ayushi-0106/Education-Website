// Mobile Menu Toggle
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');
const authButtons = document.querySelector('.auth-buttons');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        authButtons.classList.toggle('active');
        
        if (window.innerWidth <= 768) {
            if (navLinks.classList.contains('active')) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'white';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                navLinks.style.zIndex = '999';
                
                authButtons.style.display = 'flex';
                authButtons.style.position = 'absolute';
                authButtons.style.top = '250px';
                authButtons.style.left = '0';
                authButtons.style.width = '100%';
                authButtons.style.padding = '20px';
                authButtons.style.background = 'white';
                authButtons.style.justifyContent = 'center';
                authButtons.style.zIndex = '999';
            } else {
                navLinks.style.display = '';
                authButtons.style.display = '';
            }
        }
    });
}

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Newsletter Form Submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
            alert(`Thank you for subscribing with: ${email}`);
            newsletterForm.reset();
        } else {
            alert('Please enter your email address');
        }
    });
}

// Add animation on scroll
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.course-card, .category-card, .testimonial-card');
    
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (cardTop < windowHeight - 100) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});

// Initialize animation styles
document.querySelectorAll('.course-card, .category-card, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s, transform 0.6s';
});

// Trigger initial animation check
window.dispatchEvent(new Event('scroll'));

// Active link highlighting based on current page
const currentLocation = location.href;
const menuItems = document.querySelectorAll('.nav-links a');
menuItems.forEach(item => {
    if (item.href === currentLocation) {
        item.classList.add('active');
    }
});

// Courses Page Filter Functionality
const filterBtns = document.querySelectorAll('.filter-btn');
const courseCards = document.querySelectorAll('.course-card');

if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            courseCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Search functionality for courses page
const searchInput = document.querySelector('.search-box input');
const searchBtn = document.querySelector('.search-box button');

function performSearch() {
    if (!searchInput || !courseCards.length) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    let resultsFound = false;
    
    courseCards.forEach(card => {
        const title = card.querySelector('h3 a')?.textContent.toLowerCase() || '';
        const category = card.querySelector('.course-category')?.textContent.toLowerCase() || '';
        const instructor = card.querySelector('.instructor-info span')?.textContent.toLowerCase() || '';
        
        if (title.includes(searchTerm) || category.includes(searchTerm) || instructor.includes(searchTerm)) {
            card.style.display = 'block';
            resultsFound = true;
        } else {
            card.style.display = 'none';
        }
    });
    
    if (!resultsFound && searchTerm !== '') {
        alert('No courses found matching your search criteria.');
    }
}

if (searchBtn) {
    searchBtn.addEventListener('click', performSearch);
}

if (searchInput) {
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Login Form Handling
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email')?.value;
        const password = document.getElementById('password')?.value;
        
        if (email && password) {
            // Simulate login validation
            if (password.length >= 6) {
                alert('Login successful! Welcome back.');
                window.location.href = 'index.html';
            } else {
                alert('Invalid email or password');
            }
        } else {
            alert('Please fill in all fields');
        }
    });
}

// Signup Form Handling
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const password = document.getElementById('password')?.value;
        const confirmPassword = document.getElementById('confirmPassword')?.value;
        const terms = document.getElementById('terms')?.checked;
        
        if (!name || !email || !password || !confirmPassword) {
            alert('Please fill in all fields');
            return;
        }
        
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        
        if (password.length < 6) {
            alert('Password must be at least 6 characters long');
            return;
        }
        
        if (!terms) {
            alert('Please accept the Terms & Conditions');
            return;
        }
        
        // Simulate successful signup
        alert('Account created successfully! Please login.');
        window.location.href = 'login.html';
    });
}

// Password Strength Checker
const passwordInput = document.getElementById('password');
const strengthBar = document.querySelector('.strength-bar');
const strengthText = document.querySelector('.strength-text');

if (passwordInput && strengthBar && strengthText) {
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        let strength = 0;
        
        if (password.length >= 6) strength++;
        if (password.match(/[a-z]+/)) strength++;
        if (password.match(/[A-Z]+/)) strength++;
        if (password.match(/[0-9]+/)) strength++;
        if (password.match(/[$@#&!]+/)) strength++;
        
        strengthBar.className = 'strength-bar';
        
        if (password.length === 0) {
            strengthBar.style.width = '0%';
            strengthText.textContent = '';
        } else if (strength <= 2) {
            strengthBar.classList.add('weak');
            strengthText.textContent = 'Weak password';
            strengthText.style.color = '#ff6b6b';
        } else if (strength <= 4) {
            strengthBar.classList.add('medium');
            strengthText.textContent = 'Medium password';
            strengthText.style.color = '#ffd93e';
        } else {
            strengthBar.classList.add('strong');
            strengthText.textContent = 'Strong password';
            strengthText.style.color = '#51cf66';
        }
    });
}

// Password Toggle Visibility
const togglePassword = document.querySelector('.toggle-password');
if (togglePassword) {
    togglePassword.addEventListener('click', function() {
        const passwordInput = document.getElementById(this.getAttribute('data-toggle'));
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
}

// Confirm Password Match
const confirmPasswordInput = document.getElementById('confirmPassword');
if (confirmPasswordInput && passwordInput) {
    confirmPasswordInput.addEventListener('input', function() {
        if (this.value !== passwordInput.value) {
            this.style.borderColor = '#ff6b6b';
        } else {
            this.style.borderColor = '#51cf66';
        }
    });
}

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Course Enrollment Buttons
const enrollBtns = document.querySelectorAll('.btn-enroll');
enrollBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const courseCard = this.closest('.course-card');
        const courseName = courseCard.querySelector('h3 a')?.textContent || 'this course';
        
        // Check if user is logged in (simulated)
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        
        if (isLoggedIn) {
            alert(`You have successfully enrolled in "${courseName}"`);
        } else {
            const confirmLogin = confirm('Please login to enroll in this course. Would you like to login now?');
            if (confirmLogin) {
                window.location.href = 'login.html';
            }
        }
    });
});

// Pagination Click Handling
const pageLinks = document.querySelectorAll('.page-link');
pageLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        pageLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        // Simulate page change
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// Logout functionality (if needed)
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.setItem('isLoggedIn', 'false');
        alert('You have been logged out successfully');
        window.location.href = 'index.html';
    });
}

// Check login status for protected actions
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    // Update UI based on login status
    const authButtons = document.querySelector('.auth-buttons');
    if (authButtons) {
        if (isLoggedIn) {
            authButtons.innerHTML = `
                <a href="dashboard.html" class="btn btn-outline">Dashboard</a>
                <a href="#" id="logoutBtn" class="btn btn-primary">Logout</a>
            `;
        } else {
            authButtons.innerHTML = `
                <a href="login.html" class="btn btn-outline">Login</a>
                <a href="signup.html" class="btn btn-primary">Sign Up</a>
            `;
        }
    }
}

// Initialize login status
checkLoginStatus();

// Form input animations
const formInputs = document.querySelectorAll('.auth-form input');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.querySelector('i')?.style.color = '#4a6cf7';
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.querySelector('i')?.style.color = '#999';
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (window.innerWidth <= 768) {
        const mobileMenuBtn = document.querySelector('.mobile-menu');
        const navLinks = document.querySelector('.nav-links');
        const authButtons = document.querySelector('.auth-buttons');
        
        if (!mobileMenuBtn.contains(e.target) && !navLinks.contains(e.target) && !authButtons.contains(e.target)) {
            navLinks.classList.remove('active');
            authButtons.classList.remove('active');
            navLinks.style.display = '';
            authButtons.style.display = '';
        }
    }
});

// Window resize handler
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        const navLinks = document.querySelector('.nav-links');
        const authButtons = document.querySelector('.auth-buttons');
        
        if (navLinks) {
            navLinks.style.display = '';
            navLinks.style.flexDirection = '';
            navLinks.style.position = '';
            navLinks.style.top = '';
            navLinks.style.left = '';
            navLinks.style.width = '';
            navLinks.style.background = '';
            navLinks.style.padding = '';
            navLinks.style.boxShadow = '';
        }
        
        if (authButtons) {
            authButtons.style.display = '';
            authButtons.style.position = '';
            authButtons.style.top = '';
            authButtons.style.left = '';
            authButtons.style.width = '';
            authButtons.style.padding = '';
            authButtons.style.background = '';
            authButtons.style.justifyContent = '';
        }
    }
});
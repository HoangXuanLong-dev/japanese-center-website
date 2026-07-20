document.addEventListener('DOMContentLoaded', () => {
    // Sticky Navigation
    const nav = document.querySelector('nav');
    const header = document.querySelector('.header-top');
    
    if (nav && header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > header.offsetHeight) {
                nav.classList.add('sticky');
            } else {
                nav.classList.remove('sticky');
            }
        });
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<span></span><span></span><span></span>';
    
    const navContainer = document.querySelector('nav .container');
    const navMenu = document.querySelector('nav ul');
    
    if (navContainer && navMenu) {
        navContainer.appendChild(mobileMenuBtn);
        
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Mobile Dropdowns
    const dropdowns = document.querySelectorAll('nav ul li.has-dropdown');
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    });

    // Form Validation
    const form = document.querySelector('.register-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('name');
            const phoneInput = document.getElementById('phone');
            const emailInput = document.getElementById('email');
            const courseSelect = document.getElementById('course');
            
            let isValid = true;
            
            // Clean previous errors
            document.querySelectorAll('.error-msg').forEach(el => el.remove());
            
            const showError = (input, message) => {
                const error = document.createElement('span');
                error.className = 'error-msg';
                error.style.color = '#e63946';
                error.style.fontSize = '12px';
                error.style.display = 'block';
                error.style.marginTop = '4px';
                error.innerText = message;
                input.parentNode.appendChild(error);
                isValid = false;
            };
            
            if (!nameInput.value.trim()) {
                showError(nameInput, 'Vui lòng nhập họ và tên.');
            }
            
            const phoneRegex = /^[0-9]{9,11}$/;
            if (!phoneInput.value.trim()) {
                showError(phoneInput, 'Vui lòng nhập số điện thoại.');
            } else if (!phoneRegex.test(phoneInput.value.replace(/[\s.-]/g, ''))) {
                showError(phoneInput, 'Số điện thoại không hợp lệ (cần 9 - 11 chữ số).');
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim()) {
                showError(emailInput, 'Vui lòng nhập email.');
            } else if (!emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, 'Địa chỉ email không hợp lệ.');
            }
            
            if (isValid) {
                alert('Đăng ký nhận tư vấn thành công! Chúng tôi sẽ liên hệ lại với bạn sớm nhất.');
                form.reset();
            }
        });
    }
});

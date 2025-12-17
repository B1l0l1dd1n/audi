               
        // Инициализация иконок Lucide
        lucide.createIcons();
        
        // Переменные
        let currentSlide = 0;
        const slides = [
            "rs6-r.png",
            "rs7-r.png",
            "image copy.png",
            "image copy 2.png",
        ];
        
        // Инициализация при загрузке страницы
        document.addEventListener('DOMContentLoaded', function() {
            // Инициализация навигации
            initNavigation();
            
            // Инициализация точек навигации
            initDots();
            
            // Инициализация мобильного меню
            initMobileMenu();
            
            // Инициализация анимаций при скролле
            initScrollAnimations();
            
            // Инициализация поиска
            initSearch();

            // Запускаем автоматическую смену слайдов каждые 5 секунд
            setInterval(autoSlide, 5000);
        });
        
        // Навигация
        function initNavigation() {
            const navbar = document.getElementById('navbar');
            
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                
                // Подсветка активного пункта меню
                const sections = document.querySelectorAll('section');
                const navLinks = document.querySelectorAll('.nav-link');
                
                let current = "";
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    
                    if (window.scrollY >= sectionTop - 150) {
                        current = section.getAttribute('id');
                    }
                });
                
                navLinks.forEach(link => {
                    link.classList.remove('text-red-600', 'opacity-100');
                    link.classList.add('opacity-80');
                    
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('text-red-600', 'opacity-100');
                        link.classList.remove('opacity-80');
                    }
                });
            });
        }
        
        // Точки навигации
        function initDots() {
            const dots = document.querySelectorAll('.dot');
            
            dots.forEach(dot => {
                dot.addEventListener('click', function() {
                    const slideIndex = parseInt(this.getAttribute('data-slide'));
                    
                    // Обновляем активную точку
                    dots.forEach(d => d.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Меняем фон героя
                    const heroSection = document.getElementById('hero');
                    const heroImg = heroSection.querySelector('img');
                    
                    heroImg.style.opacity = '0';
                    
                    setTimeout(() => {
                        heroImg.src = slides[slideIndex];
                        heroImg.style.opacity = '1';
                    }, 300);
                    
                    currentSlide = slideIndex;
                });
            });
        }
        
        // Мобильное меню
        function initMobileMenu() {
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const mobileMenu = document.getElementById('mobileMenu');
            
            mobileMenuBtn.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
                
                // Меняем иконку
                const icon = mobileMenuBtn.querySelector('i');
                if (mobileMenu.classList.contains('hidden')) {
                    icon.setAttribute('data-lucide', 'menu');
                } else {
                    icon.setAttribute('data-lucide', 'x');
                }
                lucide.createIcons();
            });
        }
        
        function closeMobileMenu() {
            const mobileMenu = document.getElementById('mobileMenu');
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            
            mobileMenu.classList.add('hidden');
            
            // Возвращаем иконку меню
            const icon = mobileMenuBtn.querySelector('i');
            icon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        }
        
        // Анимации при скролле
        function initScrollAnimations() {
            const fadeElements = document.querySelectorAll('.fade-in');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.animationPlayState = 'running';
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1
            });
            
            fadeElements.forEach(element => {
                element.style.animationPlayState = 'paused';
                observer.observe(element);
            });
        }
        
        // Поиск
        function initSearch() {
            const searchBtn = document.getElementById('searchBtn');
            
            searchBtn.addEventListener('click', function() {
                alert('Search functionality would be implemented here. For now, please use the contact form.');
            });
        }
        
        // Модальные окна
        function openModal() {
            const modal = document.getElementById('modal');
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.style.opacity = '1';
            }, 10);
            
            // Закрыть мобильное меню если открыто
            closeMobileMenu();
        }
        
        function closeModal() {
            const modal = document.getElementById('modal');
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }
        
        function openModelModal(modelName) {
            const modal = document.getElementById('modelModal');
            const modelTitle = document.getElementById('modelTitle');
            const modelContent = document.getElementById('modelContent');
            
            // Устанавливаем заголовок
            modelTitle.textContent = modelName;
            
            // Заполняем контент в зависимости от модели
            let content = '';
            
            if (modelName === 'R8 Coupe V10') {
                content = `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <img src="https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?q=80&w=2070&auto=format&fit=crop" class="w-full h-48 object-cover rounded-lg mb-4">
                        </div>
                        <div>
                            <h3 class="text-xl font-bold mb-4">Specifications</h3>
                            <ul class="space-y-3">
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Engine</span>
                                    <span class="font-bold">5.2L V10</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Horsepower</span>
                                    <span class="font-bold">602 HP</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>0-100 km/h</span>
                                    <span class="font-bold">3.2 seconds</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Top Speed</span>
                                    <span class="font-bold">330 km/h</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Transmission</span>
                                    <span class="font-bold">7-speed S tronic</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="mt-6">
                        <p class="text-gray-300">The Audi R8 Coupe V10 combines breathtaking performance with everyday usability. With its mid-engine layout and quattro all-wheel drive, it delivers exceptional handling and traction in all conditions.</p>
                    </div>
                `;
            } else if (modelName === 'R8 Spyder GT') {
                content = `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <img src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2070&auto=format&fit=crop" class="w-full h-48 object-cover rounded-lg mb-4">
                        </div>
                        <div>
                            <h3 class="text-xl font-bold mb-4">Specifications</h3>
                            <ul class="space-y-3">
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Engine</span>
                                    <span class="font-bold">5.2L V10</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Horsepower</span>
                                    <span class="font-bold">602 HP</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>0-100 km/h</span>
                                    <span class="font-bold">3.3 seconds</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Top Speed</span>
                                    <span class="font-bold">328 km/h</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Top Operation</span>
                                    <span class="font-bold">20 seconds</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="mt-6">
                        <p class="text-gray-300">The R8 Spyder GT offers open-top exhilaration without compromising performance. The fully automatic soft top can be operated at speeds up to 50 km/h, transforming the car in just 20 seconds.</p>
                    </div>
                `;
            } else {
                content = `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <img src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=2025&auto=format&fit=crop" class="w-full h-48 object-cover rounded-lg mb-4">
                        </div>
                        <div>
                            <h3 class="text-xl font-bold mb-4">Specifications</h3>
                            <ul class="space-y-3">
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Engine</span>
                                    <span class="font-bold">5.2L V10</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Horsepower</span>
                                    <span class="font-bold">602 HP</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>0-100 km/h</span>
                                    <span class="font-bold">3.1 seconds</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Top Speed</span>
                                    <span class="font-bold">331 km/h</span>
                                </li>
                                <li class="flex justify-between border-b border-white/10 pb-2">
                                    <span>Weight</span>
                                    <span class="font-bold">1,595 kg</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="mt-6">
                        <p class="text-gray-300">The R8 V10 Plus is the track-focused variant of the R8 family. With enhanced aerodynamics, performance tuning, and weight reduction, it delivers the ultimate driving experience for enthusiasts.</p>
                    </div>
                `;
            }
            
            modelContent.innerHTML = content;
            
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.style.opacity = '1';
            }, 10);
        }
        
        function closeModelModal() {
            const modal = document.getElementById('modelModal');
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }
        
        // Форма
        function submitForm(event) {
            event.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const originalText = submitBtn.textContent;
            
            // Показываем индикатор загрузки
            submitBtn.innerHTML = '<div class="loading mx-auto"></div>';
            submitBtn.disabled = true;
            
            // Имитация отправки формы
            setTimeout(() => {
                alert('Thank you for your interest! An Audi specialist will contact you within 24 hours.');
                closeModal();
                
                // Сбрасываем форму
                document.getElementById('contactForm').reset();
                
                // Восстанавливаем кнопку
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        }
        
        // Видео
        function playVideo() {
            window.open('https://www.youtube.com/watch?v=5g2ghmubZSU', '_blank');
        }
        
        // Автоматическая смена слайдов
        function autoSlide() {
            const dots = document.querySelectorAll('.dot');
            
            currentSlide = (currentSlide + 1) % slides.length;
            
            // Обновляем активную точку
            dots.forEach(d => d.classList.remove('active'));
            dots[currentSlide].classList.add('active');
            
            // Меняем фон героя
            const heroSection = document.getElementById('hero');
            const heroImg = heroSection.querySelector('img');
            
            heroImg.style.opacity = '0';
            
            setTimeout(() => {
                heroImg.src = slides[currentSlide];
                heroImg.style.opacity = '1';
            }, 300);
        }
        
        // Запускаем автоматическую смену слайдов каждые 5 секунд
        setInterval(autoSlide, 5000);
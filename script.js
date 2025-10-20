document.addEventListener('DOMContentLoaded', () => {
    // ==============================================
    // 1. عداد الإنجازات (Counter Effect)
    // ==============================================
    const counters = document.querySelectorAll('.counter');

    const runCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        let current = 0;
        const speed = 8; // سرعة العداد

        const updateCounter = () => {
            const increment = target / 200;

            if (current < target) {
                current += increment;
                counter.innerText = Math.ceil(current); 
                
                setTimeout(updateCounter, speed); 
            } else {
                counter.innerText = target;
                // إضافة العلامات (+ أو %) حسب الهدف
                if (target === 99) { // نسبة النجاح 99%
                    counter.innerText += '%';
                } else if (target === 20 || target === 10) { // سنوات الخبرة
                    counter.innerText = target; 
                }
            }
        };
        updateCounter(); 
    };

    counters.forEach(counter => runCounter(counter));


    // ==============================================
    // 2. شريط آراء الموكلين (Carousel)
    // ==============================================
    const carousel = document.querySelector('.testimonial-carousel');
    const quotes = carousel ? carousel.querySelectorAll('.testimonial-quote') : [];
    
    let currentIndex = 0;
    const intervalTime = 5000; // 5 ثواني للتغيير التلقائي

    function updateCarouselDisplay() {
        if (quotes.length === 0) return;

        // إخفاء جميع الآراء أولاً
        quotes.forEach(quote => {
            quote.style.opacity = 0;
            quote.style.position = 'absolute'; 
            quote.style.zIndex = 1;
        });

        // إظهار الشهادة الحالية مع تأثير تدريجي (Fade-in)
        quotes[currentIndex].style.opacity = 1;
        quotes[currentIndex].style.position = 'relative';
        quotes[currentIndex].style.zIndex = 2;
        quotes[currentIndex].style.transition = 'opacity 1s ease-in-out';
    }

    function showNextQuote() {
        currentIndex = (currentIndex + 1) % quotes.length;
        updateCarouselDisplay();
    }

    // تفعيل التشغيل
    if (quotes.length > 0) {
        updateCarouselDisplay();
        
        if (quotes.length > 1) {
            setInterval(showNextQuote, intervalTime);
        }
    }
});
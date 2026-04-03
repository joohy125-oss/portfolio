document.addEventListener('DOMContentLoaded', () => {
    // 부드러운 스크롤 (네비게이션 클릭 시)
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 스크롤 중 나타나는 페이드 인 (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // 15% 정도 보였을 때 애니메이션 실행
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 화면에 나타나면 visible 클래스 부여
                entry.target.classList.add('visible');
                // 한 번 나타난 후에는 관찰 해제
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 대상 요소들에 초기 애니메이션 클래스 세팅
    const animatedElements = document.querySelectorAll('.section-title, .hero-content, .about-text, .service-card, .project-card, .strength-item, .contact-desc');
    
    animatedElements.forEach((el, index) => {
        el.classList.add('fade-up');
        // 각성 요소별로 약간의 delay를 주면 더 자연스럽게 나타납니다
        el.style.transitionDelay = `${(index % 3) * 0.1}s`;
        observer.observe(el);
    });
});

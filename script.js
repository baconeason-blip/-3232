document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // 阻止表單實際提交

        // 模擬成功提交
        formMessage.textContent = '感謝您的留言！我已收到您的訊息。';
        formMessage.classList.remove('hidden');
        contactForm.reset(); // 清空表單

        // 幾秒後隱藏訊息
        setTimeout(() => {
            formMessage.classList.add('hidden');
            formMessage.textContent = '';
        }, 5000);
    });

    // 捲動平滑效果 (可選)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
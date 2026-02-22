document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('clickBtn');
    const message = document.getElementById('message');
    
    button.addEventListener('click', function() {
        message.textContent = '🎉 Merci d\'avoir cliqué ! Ce site est déployé sur Netlify.';
        message.style.color = '#ffd700';
        
        // Animation de confettis simplifiée
        createConfetti();
    });
});

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)' },
            { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)` }
        ], {
            duration: Math.random() * 2000 + 1000,
            easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
}

console.log('🚀 Site déployé sur Netlify !');
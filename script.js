document.addEventListener("DOMContentLoaded", () => {
    
   
    const boutonsAction = document.querySelectorAll('.btn, .b');
    
    boutonsAction.forEach(bouton => {
        bouton.addEventListener('click', () => {
            if (navigator.vibrate) {
               
                navigator.vibrate(50);
            }
        });
    });

   
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('touchstart', function() {
            
        }, { passive: true });
    });
});
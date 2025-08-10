document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const voucherCard = document.getElementById('voucher-card');
    const penaltyCard = document.getElementById('penalty-card');
    const expirationDateEl = document.getElementById('expiration-date');
    const exchangeBtn = document.getElementById('exchange-btn');

    const mainCard = document.querySelector('.card:not(.result-card)');

    // --- Manejo del botón SÍ ---
    yesBtn.addEventListener('click', () => {
        // Ocultar tarjeta principal y de penalización
        mainCard.classList.add('hidden');
        penaltyCard.classList.add('hidden');

        // Mostrar tarjeta de voucher
        voucherCard.classList.remove('hidden');

        // Calcular fecha de expiración
        const expiration = new Date();
        expiration.setDate(expiration.getDate() + 5);
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        expirationDateEl.textContent = expiration.toLocaleDateString('es-ES', options);
    });

    // --- Manejo del botón NO ---
    noBtn.addEventListener('click', () => {
        // Ocultar tarjeta principal y de voucher
        mainCard.classList.add('hidden');
        voucherCard.classList.add('hidden');

        // Mostrar tarjeta de penalización
        penaltyCard.classList.remove('hidden');
    });

    // --- Lógica del botón Intercambiar ---
    exchangeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const phoneNumber = '5491126310568'; // Número en formato internacional sin +, - o espacios
        const message = encodeURIComponent('Hola, soy Mavi. Vine a cambiar el voucher por una de estas tres salidas.');
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
        
        // Redirigir a WhatsApp
        window.open(whatsappUrl, '_blank');
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const balloonContainer = document.getElementById('balloon-container');
    let isOpened = false;

    // Colores tipo Minecraft
    const colors = ['#FF5555', '#55FF55', '#5555FF', '#FFFF55', '#FF55FF', '#55FFFF', '#FFAA00'];

    envelopeWrapper.addEventListener('click', () => {
        if (!isOpened) {
            // Abrir sobre
            envelopeWrapper.classList.add('open');
            isOpened = true;
            
            // Generar globos con un poquito de retraso para que coincida con la apertura
            setTimeout(createBalloons, 600);
        }
    });

    function createBalloons() {
        const balloonCount = 35; // Cantidad de globos a disparar
        
        for (let i = 0; i < balloonCount; i++) {
            setTimeout(() => {
                const balloon = document.createElement('div');
                balloon.classList.add('balloon');
                
                // Aleatoriedades para la posición y colores
                const leftPosition = Math.random() * 100; // Ancho pantalla 0% - 100%
                const color = colors[Math.floor(Math.random() * colors.length)];
                const duration = Math.random() * 3 + 4; // Entre 4 y 7 segundos flotando
                const delay = Math.random() * 1.5; // Entre 0 y 1.5 segundos de retraso al salir

                balloon.style.left = `${leftPosition}vw`;
                balloon.style.backgroundColor = color;
                balloon.style.animationDuration = `${duration}s`;
                balloon.style.animationDelay = `${delay}s`;

                balloonContainer.appendChild(balloon);

                // Destruir el globo de la memoria una vez terminó su animación
                setTimeout(() => {
                    balloon.remove();
                }, (duration + delay) * 1000);

            }, i * 150); // Aparecen espaciados levemente
        }
    }
});

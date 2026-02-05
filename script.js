// --- TUS FRASES DE AMOR (EXACTAS) ---
// Asegúrate de que las fotos en tu carpeta se llamen: 1.jpg, 2.jpg... hasta 10.jpg

const historia = [
    { 
        img: '10.jpg', 
        titulo: "Detalles que Enamoran", 
        texto: "🌸 Desde que llegaste, todo cambió sin hacer ruido… como esas cosas simples que no intentan impresionar, pero terminan siendo lo más hermoso. Estar contigo me enseñó que la belleza verdadera no se grita, se siente en los detalles. 💖✨" 
    },
    { 
        img: '9.jpg', 
        titulo: "Mi Calma en el Caos", 
        texto: "💫 No fue solo tu rostro bonito lo que me atrapó, fue la forma en la que tu sencillez hace que el mundo se vea más ligero. Estar contigo es como encontrar calma en medio del caos, como un lugar seguro. 🥺🌙" 
    },
    { 
        img: '8.jpg', 
        titulo: "Tu Forma de Ser", 
        texto: "🌷 A veces te miro y pienso que lo más precioso de ti no es lo que todos notan, sino lo que solo se descubre con el tiempo… tu forma de ser, tan real, tan tranquila, tan tú. Y eso es lo que más me enamora. ❤️✨" 
    },
    { 
        img: '7.jpg', 
        titulo: "La Belleza Sincera", 
        texto: "🌹 Contigo aprendí que no hace falta nada exagerado para ser especial. Tu simple presencia convierte un día normal en algo inolvidable, como si la vida me recordara que lo más hermoso siempre es lo más sincero. 🌸💕" 
    },
    { 
        img: '6.jpg', 
        titulo: "Tu Luz Suave", 
        texto: "🌙 Estar a tu lado es como caminar despacio en una noche tranquila, sin prisa, solo disfrutando. Tu belleza no es solo externa, es esa luz suave que transmites sin darte cuenta. 💫💖" 
    },
    { 
        img: '5.jpg', 
        titulo: "Tu Magia Natural", 
        texto: "🍃 Me encanta que no intentes ser perfecta, porque en tu naturalidad hay una magia que no se puede copiar. Eres hermosa como las cosas simples: como el cielo, como el viento, como un momento que se queda para siempre. 🌷✨" 
    },
    { 
        img: '4.jpg', 
        titulo: "Sin Palabras Grandes", 
        texto: "💐 Nunca pensé que alguien pudiera hacerme sentir tanto solo con su forma de existir. Tu sencillez es tu mayor encanto, y estar contigo es como vivir una historia bonita sin necesidad de palabras grandes. ❤️🌸" 
    },
    { 
        img: '3.jpg', 
        titulo: "Un Abrazo al Alma", 
        texto: "🌟 A veces me pregunto si sabes lo especial que eres… porque mientras tú solo eres tú, yo siento que estoy frente a algo único. Tu belleza es tranquila, de esas que abrazan el alma. 🥺💖" 
    },
    { 
        img: '2.jpg', 
        titulo: "Todo Tiene Sentido", 
        texto: "🕊️ Lo hermoso de estar contigo es que no necesito nada más. Tu forma simple de amar, de sonreír, de mirar… hace que todo tenga sentido, como si la vida se volviera más bonita contigo cerca. ✨❤️" 
    },
    { 
        img: '1.jpg', 
        titulo: "Mi Lugar Favorito", 
        texto: "🌸 Si alguien me preguntara qué es lo más lindo de ti, no hablaría solo de tu belleza… hablaría de la paz que transmites, de lo fácil que es estar contigo, de cómo tu sencillez se volvió mi lugar favorito. 💖🌙" 
    }
];

// --- GENERAR HISTORIA (Lógica del Sistema) ---
const contenedor = document.getElementById('contenedor-capitulos');

historia.forEach((item, index) => {
    const div = document.createElement('div');
    div.classList.add('capitulo');
    
    // Estructura de cada tarjeta con la foto y el texto
    div.innerHTML = `
        <div class="foto-marco">
            <img src="${item.img}" alt="Recuerdo ${index}" onerror="this.src='https://via.placeholder.com/400x600/2b1111/ffd700?text=Foto+No+Cargada'">
        </div>
        <div class="texto-historia">
            <h3>${item.titulo}</h3>
            <p>${item.texto}</p>
        </div>
    `;
    
    contenedor.appendChild(div);
});

// --- FUNCIONES DE INICIO Y EFECTOS ---
function iniciarExperiencia() {
    document.getElementById('historia').classList.remove('oculto');
    const musica = document.getElementById('musica');
    musica.volume = 0.5; // Volumen agradable
    
    // Intentar reproducir música
    musica.play().catch(e => console.log("El navegador pide interacción para el audio"));
    
    // Scroll suave hacia abajo
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
}

// --- EFECTO DE LLUVIA (Rosas, Huellitas y Magia) ---
function crearLluvia() {
    const contenedor = document.getElementById('lluvia-elementos');
    const iconos = ['🌹', '✨', '🐾', '❤️', '🐕', '🍂']; // Incluye huellitas y perritos
    
    setInterval(() => {
        const el = document.createElement('div');
        el.classList.add('flotante');
        el.innerText = iconos[Math.floor(Math.random() * iconos.length)];
        
        // Posición y velocidad aleatoria
        el.style.left = Math.random() * 100 + 'vw';
        el.style.animationDuration = (Math.random() * 5 + 4) + 's';
        el.style.fontSize = (Math.random() * 20 + 15) + 'px';
        
        contenedor.appendChild(el);
        
        // Limpiar elementos viejos para que no se sature
        setTimeout(() => el.remove(), 9000);
    }, 400);
}

// Iniciar la lluvia de elementos
crearLluvia();
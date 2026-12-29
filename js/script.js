
const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');

let musicOn = false;

// Iniciar música
async function tocarMusica() {

    try {

        music.volume = 0.7;

        await music.play();

        musicOn = true;

        musicToggle.innerHTML =
            '<i class="bi bi-volume-up-fill"></i>';

        console.log('Música iniciada com sucesso!');

    } catch (error) {

        console.error('Erro ao tocar música:', error);

        musicOn = false;

        musicToggle.innerHTML =
            '<i class="bi bi-volume-mute-fill"></i>';

    }

}

// Primeiro clique inicia a música
startBtn.addEventListener('click', async () => {

    await tocarMusica();

    showScreen('letterScreen');

});

// Controle de música
musicToggle.addEventListener('click', async () => {

    if (musicOn) {

        music.pause();

        musicOn = false;

        musicToggle.innerHTML =
            '<i class="bi bi-volume-mute-fill"></i>';

    } else {

        await tocarMusica();

    }

});

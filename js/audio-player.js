// ФАЙЛ: js/audio-player.js
// НАЗНАЧЕНИЕ: Один проигрыватель карточек, защита от запоздалых play()/ended.
// РАЗДЕЛЫ: 1. Состояние плеера; 2. Запуск и остановка; 3. Подключение карточек.
let currentAudio = null;
let currentCard = null;
let playbackRequest = 0;

// НАЧАЛО ФУНКЦИИ markCard
/** Подсветка карточки и состояние кнопки-названия для экранного диктора меняются вместе. */
function markCard(card, playing) {
    card.classList.toggle('playing', playing);
    const button = card.querySelector('.card-play');
    if (button) button.setAttribute('aria-pressed', String(playing));
}
// КОНЕЦ ФУНКЦИИ markCard

// НАЧАЛО ФУНКЦИИ handleCardAudio
function handleCardAudio(card) {
    const audioSrc = card.getAttribute('data-audio');
    if (!audioSrc) return;
    const request = ++playbackRequest;
    if (currentCard === card && currentAudio && !currentAudio.paused) {
        currentAudio.pause();
        markCard(card, false);
        return;
    }
    if (currentCard !== card || !currentAudio) {
        if (currentAudio) currentAudio.pause();
        if (currentCard) markCard(currentCard, false);
        const audio = new Audio(audioSrc);
        currentAudio = audio;
        currentCard = card;
        audio.addEventListener('ended', () => {
            if (currentAudio !== audio) return;
            playbackRequest++;
            markCard(card, false);
            currentAudio = null;
            currentCard = null;
        });
    }
    const audio = currentAudio;
    audio.play().then(() => {
        if (request === playbackRequest && currentAudio === audio && !audio.paused) markCard(card, true);
    }).catch(error => {
        // Отклонённое обещание старого трека не сбрасывает уже выбранную карточку.
        if (request !== playbackRequest || currentAudio !== audio) return;
        console.warn('Не удалось воспроизвести аудио: ' + audioSrc, error);
        markCard(card, false);
        currentAudio = null;
        currentCard = null;
    });
}
// КОНЕЦ ФУНКЦИИ handleCardAudio

// НАЧАЛО ФУНКЦИИ initAudioPlayer
window.initAudioPlayer = function () {
    document.querySelectorAll('.country-card').forEach(card => {
        if (card.dataset.audioBound === 'true') return;
        card.dataset.audioBound = 'true';
        card.addEventListener('click', event => {
            if (event.target.closest('a')) return;
            handleCardAudio(card);
        });
    });
};
// КОНЕЦ ФУНКЦИИ initAudioPlayer

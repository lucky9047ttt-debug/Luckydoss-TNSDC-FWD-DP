document.addEventListener('DOMContentLoaded', () => {

    const videoUpload = document.getElementById('video-upload');

    const audioUpload = document.getElementById('audio-upload');

    const videoPlayer = document.getElementById('video-player');

    const audioPlayer = document.getElementById('audio-player');

    const playVideoBtn = document.getElementById('play-video-btn');

    const pauseVideoBtn = document.getElementById('pause-video-btn');

    const playAudioBtn = document.getElementById('play-audio-btn');

    const pauseAudioBtn = document.getElementById('pause-audio-btn');

    // Handle video file upload

    videoUpload.addEventListener('change', (event) => {

        const file = event.target.files[0];

        if (file) {

            const videoURL = URL.createObjectURL(file);

            videoPlayer.src = videoURL;

        }

    });

    // Handle audio file upload

    audioUpload.addEventListener('change', (event) => {

        const file = event.target.files[0];

        if (file) {

            const audioURL = URL.createObjectURL(file);

            audioPlayer.src = audioURL;

        }

    });

    // Control video playback

    playVideoBtn.addEventListener('click', () => {

        videoPlayer.play();

    });

    pauseVideoBtn.addEventListener('click', () => {

        videoPlayer.pause();

    });

    // Control audio playback

    playAudioBtn.addEventListener('click', () => {

        audioPlayer.play();

    });

    pauseAudioBtn.addEventListener('click', () => {

        audioPlayer.pause();

    });

});
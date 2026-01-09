// script.js
const videoPlayer = document.getElementById('moviePlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const stopBtn = document.getElementById('stopBtn');
const volumeBtn = document.getElementById('volumeBtn');
const volumeSlider = document.getElementById('volumeSlider');
const progressBar = document.getElementById('progressBar');
const progressContainer = document.getElementById('progressContainer');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const rewindBtn = document.getElementById('rewindBtn');
const forwardBtn = document.getElementById('forwardBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const movieList = document.getElementById('movieList');

const movies = [
    {
        id: 1,
        title: "Big Buck Bunny",
        duration: "10:34",
        thumbnail: "kiki.jpg",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    },
    {
        id: 2,
        title: "Elephant Dream",
        duration: "10:53",
        thumbnail: "cavnv.jpg",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
    },
    {
        id: 3,
        title: "Sintel",
        duration: "14:48",
        thumbnail: "hihi.jpg",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
    },
   
];


function initMovieList() {
    movieList.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.dataset.id = movie.id;
        
        movieCard.innerHTML = `
            <img src="${movie.thumbnail}" alt="${movie.title}" class="movie-thumbnail">
            <div class="movie-info">
                <div class="movie-title">${movie.title}</div>
                <div class="movie-duration">${movie.duration}</div>
            </div>
        `;
        
        movieCard.addEventListener('click', () => {
            
            document.querySelectorAll('.movie-card').forEach(card => {
                card.classList.remove('active');
            });
            movieCard.classList.add('active');
            
            
            videoPlayer.src = movie.videoUrl;
            videoPlayer.play();
            updatePlayButton(true);
        });
        
        movieList.appendChild(movieCard);
    });
    
    
    movieList.querySelector('.movie-card').classList.add('active');
}


function updatePlayButton(isPlaying) {
    const icon = playPauseBtn.querySelector('i');
    icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
}


function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

 
    function updateProgress() {
    const { currentTime, duration } = videoPlayer;
    const progressPercent = (currentTime / duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
    
    currentTimeEl.textContent = formatTime(currentTime);
    
    
    if (duration && !isNaN(duration)) {
        durationEl.textContent = formatTime(duration);
    }
}


function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = videoPlayer.duration;
    
    videoPlayer.currentTime = (clickX / width) * duration;
}


function toggleFullscreen() {
    const playerSection = document.querySelector('.player-section');
    
    if (!document.fullscreenElement) {
        if (playerSection.requestFullscreen) {
            playerSection.requestFullscreen();
        } else if (playerSection.webkitRequestFullscreen) {
            playerSection.webkitRequestFullscreen();
        } else if (playerSection.msRequestFullscreen) {
            playerSection.msRequestFullscreen();
        }
        
        fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
        
        fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
    }
}


function updateVolumeIcon() {
    const volume = videoPlayer.volume;
    const icon = volumeBtn.querySelector('i');
    
    if (volume === 0) {
        icon.className = 'fas fa-volume-mute';
    } else if (volume < 0.5) {
        icon.className = 'fas fa-volume-down';
    } else {
        icon.className = 'fas fa-volume-up';
    }
}


videoPlayer.addEventListener('click', () => {
    if (videoPlayer.paused) {
        videoPlayer.play();
        updatePlayButton(true);
    } else {
        videoPlayer.pause();
        updatePlayButton(false);
    }
});

videoPlayer.addEventListener('play', () => updatePlayButton(true));
videoPlayer.addEventListener('pause', () => updatePlayButton(false));
videoPlayer.addEventListener('timeupdate', updateProgress);
videoPlayer.addEventListener('loadedmetadata', updateProgress);

playPauseBtn.addEventListener('click', () => {
    if (videoPlayer.paused) {
        videoPlayer.play();
        updatePlayButton(true);
    } else {
        videoPlayer.pause();
        updatePlayButton(false);
    }
});

stopBtn.addEventListener('click', () => {
    videoPlayer.pause();
    videoPlayer.currentTime = 0;
    updatePlayButton(false);
});

volumeBtn.addEventListener('click', () => {
    if (videoPlayer.volume > 0) {
        videoPlayer.volume = 0;
        volumeSlider.value = 0;
    } else {
        videoPlayer.volume = 1;
        volumeSlider.value = 1;
    }
    updateVolumeIcon();
});

volumeSlider.addEventListener('input', () => {
    videoPlayer.volume = volumeSlider.value;
    updateVolumeIcon();
});

progressContainer.addEventListener('click', setProgress);

rewindBtn.addEventListener('click', () => {
    videoPlayer.currentTime -= 10;
});

forwardBtn.addEventListener('click', () => {
    videoPlayer.currentTime += 10;
});

fullscreenBtn.addEventListener('click', toggleFullscreen);


document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) {
        fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
    }
});

// Initialize the app
initMovieList();
updateVolumeIcon();

// Show a welcome message when page loads
window.addEventListener('load', () => {
    console.log("Simple Movie Player loaded successfully!");
    console.log("Click on a movie from the library to start watching.");
});
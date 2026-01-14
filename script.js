document.addEventListener('DOMContentLoaded', function() {
    const currentYear = new Date().getFullYear();
    document.getElementById('current-year').textContent = currentYear;
    
    const users = [
        { username: 'zoe', password: 'zoe123', name: 'Zoe' },
        { username: 'marcell', password: 'marcell123', name: 'Marcell' },
        { username: 'luna', password: 'luna123', name: 'Luna' }
    ];
    
    const getRandomFutureYear = () => {
        const years = [2025, 2026];
        return years[Math.floor(Math.random() * years.length)];
    };
    
    const getRandomFutureDate = () => {
        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setMonth(currentDate.getMonth() + Math.floor(Math.random() * 6));
        return futureDate;
    };
    
    const formatHungarianMonth = (date) => {
        const months = [
            'január', 'február', 'március', 'április', 
            'május', 'június', 'július', 'augusztus',
            'szeptember', 'október', 'november', 'december'
        ];
        return months[date.getMonth()];
    };
    
    const topSongs = [
        { 
            title: 'Neon Dreams', 
            artist: 'Luna Eclipse', 
            genre: 'Synthwave', 
            duration: '3:45',
            year: 2025,
            releaseDate: getRandomFutureDate()
        },
        { 
            title: 'Quantum Love', 
            artist: 'Digital Hearts', 
            genre: 'Future Pop', 
            duration: '3:22',
            year: 2026,
            releaseDate: getRandomFutureDate()
        },
        { 
            title: 'Starlight Velocity', 
            artist: 'Cosmic Pulse', 
            genre: 'Electronic', 
            duration: '4:18',
            year: 2025,
            releaseDate: getRandomFutureDate()
        },
        { 
            title: 'Echoes in the Void', 
            artist: 'Neural Nexus', 
            genre: 'Ambient', 
            duration: '5:30',
            year: 2026,
            releaseDate: getRandomFutureDate()
        },
        { 
            title: 'Digital Rain', 
            artist: 'Cyber Sync', 
            genre: 'Chillstep', 
            duration: '4:05',
            year: 2025,
            releaseDate: getRandomFutureDate()
        },
        { 
            title: 'Hologram Heart', 
            artist: 'Virtual Emotion', 
            genre: 'Synthpop', 
            duration: '3:50',
            year: 2026,
            releaseDate: getRandomFutureDate()
        },
        { 
            title: 'Neural Networks', 
            artist: 'AI Symphony', 
            genre: 'Experimental', 
            duration: '6:15',
            year: 2025,
            releaseDate: getRandomFutureDate()
        },
        { 
            title: 'Solar Flare Romance', 
            artist: 'Stellar Connection', 
            genre: 'Space Rock', 
            duration: '4:42',
            year: 2026,
            releaseDate: getRandomFutureDate()
        }
    ];
    
    const playlists = [
        {
            name: '2026 Új Hullám',
            genre: 'Future Sounds',
            year: 2026,
            songs: [
                { title: 'Neon Dreams', artist: 'Luna Eclipse', duration: '3:45' },
                { title: 'Quantum Love', artist: 'Digital Hearts', duration: '3:22' },
                { title: 'Digital Rain', artist: 'Cyber Sync', duration: '4:05' },
                { title: 'Hologram Heart', artist: 'Virtual Emotion', duration: '3:50' },
                { title: 'Solar Flare Romance', artist: 'Stellar Connection', duration: '4:42' }
            ]
        },
        {
            name: '2025 Innováció',
            genre: 'Electronic Evolution',
            year: 2025,
            songs: [
                { title: 'Starlight Velocity', artist: 'Cosmic Pulse', duration: '4:18' },
                { title: 'Echoes in the Void', artist: 'Neural Nexus', duration: '5:30' },
                { title: 'Neural Networks', artist: 'AI Symphony', duration: '6:15' },
                { title: 'Binary Emotions', artist: 'Code Harmony', duration: '3:38' },
                { title: 'Digital Sunrise', artist: 'Tech Wave', duration: '4:25' }
            ]
        },
        {
            name: 'Jövő Zenéi',
            genre: 'Next Generation',
            year: 2026,
            songs: [
                { title: 'AI Symphony', artist: 'Neural Beats', duration: '5:20' },
                { title: 'Virtual Reality', artist: 'Digital Dreams', duration: '4:15' },
                { title: 'Quantum Leap', artist: 'Future Sound', duration: '3:55' },
                { title: 'Cyber Romance', artist: 'Tech Hearts', duration: '4:08' },
                { title: 'Stellar Journey', artist: 'Cosmic Traveler', duration: '6:30' }
            ]
        }
    ];
    
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('.nav-link');
    const loginForm = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');
    const logoutLink = document.getElementById('logout-link');
    const protectedLink = document.querySelector('[data-page="protected"]');
    const welcomeMessage = document.getElementById('welcome-message');
    const topSongsContainer = document.getElementById('top-songs');
    const playlistContainer = document.getElementById('playlist-container');
    
    const currentUser = sessionStorage.getItem('currentUser');
    
    renderTopSongs();
    
    if (currentUser) {
        renderPlaylists();
        updateUIForLoggedInUser(JSON.parse(currentUser));
    } else {
        protectedLink.style.opacity = '0.5';
        protectedLink.style.pointerEvents = 'none';
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            
            if (!pageId) return;
            
            if (pageId === 'protected' && !sessionStorage.getItem('currentUser')) {
                showPage('login');
                setActiveNavLink('login');
                showError('Kérjük, jelentkezz be a playlistek megtekintéséhez!');
                return;
            }
            
            showPage(pageId);
            setActiveNavLink(pageId);
        });
    });
    
    logoutLink.addEventListener('click', function(e) {
        e.preventDefault();
        logout();
    });
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        const user = users.find(u => u.username === username && u.password === password);
        
        if (user) {
            sessionStorage.setItem('currentUser', JSON.stringify(user));
            updateUIForLoggedInUser(user);
            showPage('protected');
            setActiveNavLink('protected');
            errorMessage.style.display = 'none';
            loginForm.reset();
            
            renderPlaylists();
        } else {
            showError('Hibás felhasználónév vagy jelszó!');
        }
    });
    
    function renderTopSongs() {
        topSongsContainer.innerHTML = '';
        
        topSongs.forEach(song => {
            const monthName = formatHungarianMonth(song.releaseDate);
            const songCard = document.createElement('div');
            songCard.className = 'song-card';
            songCard.innerHTML = `
                <h3>${song.title}</h3>
                <div class="song-info">
                    <div class="song-info-item">
                        <span>🎤</span>
                        <span>${song.artist}</span>
                    </div>
                    <div class="song-info-item">
                        <span>🎵</span>
                        <span>${song.genre}</span>
                    </div>
                    <div class="song-info-item">
                        <span>⏱️</span>
                        <span>${song.duration}</span>
                    </div>
                    <div class="song-info-item">
                        <span>📅</span>
                        <span>${song.year} ${monthName}</span>
                    </div>
                </div>
            `;
            topSongsContainer.appendChild(songCard);
        });
    }
    
    function renderPlaylists() {
        playlistContainer.innerHTML = '';
        
        const now = new Date();
        const currentMonth = formatHungarianMonth(now);
        
        playlists.forEach(playlist => {
            const playlistCard = document.createElement('div');
            playlistCard.className = 'playlist-card';
            
            let songsHTML = '';
            playlist.songs.forEach((song, index) => {
                songsHTML += `
                    <div class="song-row">
                        <div class="song-details">
                            <div class="song-name">${index + 1}. ${song.title}</div>
                            <div class="song-artist">${song.artist}</div>
                        </div>
                        <div class="song-duration">${song.duration}</div>
                    </div>
                `;
            });
            
            playlistCard.innerHTML = `
                <div class="playlist-header">
                    <h3>${playlist.name}</h3>
                    <p class="playlist-genre">${playlist.genre} • ${playlist.year} ${currentMonth}</p>
                </div>
                <div class="playlist-songs">
                    ${songsHTML}
                </div>
            `;
            
            playlistContainer.appendChild(playlistCard);
        });
    }
    
    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });
        
        document.getElementById(pageId).classList.add('active');
    }
    
    function setActiveNavLink(pageId) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });
    }
    
    function updateUIForLoggedInUser(user) {
        welcomeMessage.textContent = `Üdv újra, ${user.name}!`;
        protectedLink.style.opacity = '1';
        protectedLink.style.pointerEvents = 'auto';
    }
    
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        setTimeout(() => {
            errorMessage.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                errorMessage.style.animation = '';
            }, 500);
        }, 10);
    }
    
    function logout() {
        sessionStorage.removeItem('currentUser');
        showPage('home');
        setActiveNavLink('home');
        protectedLink.style.opacity = '0.5';
        protectedLink.style.pointerEvents = 'none';
        welcomeMessage.textContent = 'Üdvözöljük a MelodyFlow-on!';
    }
    
    if (!currentUser) {
        showPage('home');
        setActiveNavLink('home');
    }
    
    console.log('Aktuális zenei ajánló rendszer 2025-2026 tartalommal');
    console.log('A dátumok dinamikusan generálódnak');
});
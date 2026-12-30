(() => {
    const root = document.documentElement;
    const themeStorageKey = 'theme';

    const getSavedTheme = () => {
        try {
            const savedTheme = window.localStorage.getItem(themeStorageKey);
            return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
        } catch {
            return 'dark';
        }
    };

    const setTheme = (theme, persist = true) => {
        const selectedTheme = theme === 'light' ? 'light' : 'dark';
        root.setAttribute('data-theme', selectedTheme);

        if (persist) {
            try {
                window.localStorage.setItem(themeStorageKey, selectedTheme);
            } catch {
                // Theme switching remains available if browser storage is disabled.
            }
        }

        updateThemeButtons();
    };

    const updateThemeButtons = () => {
        const isDark = root.getAttribute('data-theme') !== 'light';

        document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
            const icon = button.querySelector('i');
            const label = button.querySelector('span');
            const actionLabel = isDark ? 'light' : 'dark';

            button.setAttribute('aria-pressed', String(isDark));
            button.setAttribute('aria-label', `Switch to ${actionLabel} theme`);
            button.title = `Switch to ${actionLabel} theme`;

            if (icon) {
                icon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
            }

            if (label) {
                label.textContent = isDark ? 'Light mode' : 'Dark mode';
            }
        });
    };

    const initializeSpotifyShuffle = () => {
        const player = document.querySelector('[data-spotify-player]');
        const title = document.querySelector('[data-spotify-featured-title]');
        const shuffleButton = document.querySelector('[data-spotify-shuffle]');
        const playlists = [
            { name: 'Awie (1994–2026)', id: '1myOXAprSS5bBnP7MW7pDg' },
            { name: 'XPDC: Chapter 4', id: '0ncYaDw7PBmAmly4DFUlYa' },
            { name: 'Dewa 19: Rejuvinate Chapter', id: '2Bs2NnJrv8iRJJI95JXl1P' },
            { name: 'Adibah Noor', id: '2cFGrGoO4u2C7j8oR8VsD9' },
            { name: 'WINGS 40 Tahun (1985–2025)', id: '5vAcODvUkJ7aXVlpsqn5yf' },
            { name: 'Terima Kasih, Saleem.', id: '128dobvM5NJjaXoEcrfnBX' }
        ];

        if (!player || !title) {
            return;
        }

        let currentPlaylistId = null;

        const loadRandomPlaylist = () => {
            const availablePlaylists = playlists.filter((playlist) => playlist.id !== currentPlaylistId);
            const choices = availablePlaylists.length ? availablePlaylists : playlists;
            const selectedPlaylist = choices[Math.floor(Math.random() * choices.length)];

            currentPlaylistId = selectedPlaylist.id;
            title.textContent = selectedPlaylist.name;
            player.title = `Play the ${selectedPlaylist.name} Spotify playlist`;
            player.src = `https://open.spotify.com/embed/playlist/${selectedPlaylist.id}?autoplay=1&theme=0`;
        };

        if (shuffleButton) {
            shuffleButton.addEventListener('click', loadRandomPlaylist);
        }

        loadRandomPlaylist();
    };

    const initializeTiaraChat = () => {
        if (document.getElementById('tiara-widget')) {
            return;
        }

        const widget = document.createElement('div');
        widget.id = 'tiara-widget';
        widget.innerHTML = `
            <button id="tiara-fab" type="button" aria-label="Open Tiara portfolio assistant" aria-controls="tiara-panel" aria-expanded="false" title="Tiara assistant">
                <img src="assets/images/icon/tiara.png" alt="">
            </button>
            <section id="tiara-panel" role="dialog" aria-labelledby="tiara-title" aria-modal="false" aria-hidden="true" inert>
                <div class="tiara-header">
                    <div><strong id="tiara-title">Tiara</strong><small>Portfolio assistant</small></div>
                    <button id="tiara-close" type="button" aria-label="Close chat">×</button>
                </div>
                <div id="tiara-messages" class="tiara-messages" role="log" aria-live="polite" aria-relevant="additions">
                    <div class="tiara-msg bot">Hai! Saya Tiara. Nak tahu tentang projek, research, skills, resume, atau contact?</div>
                </div>
                <form id="tiara-form" class="tiara-form">
                    <label class="tiara-sr-only" for="tiara-input">Your message</label>
                    <input id="tiara-input" type="text" placeholder="Tanya tentang portfolio…" autocomplete="off" required>
                    <button type="submit">Send</button>
                </form>
            </section>`;

        document.body.append(widget);

        const panel = widget.querySelector('#tiara-panel');
        const fab = widget.querySelector('#tiara-fab');
        const close = widget.querySelector('#tiara-close');
        const form = widget.querySelector('#tiara-form');
        const input = widget.querySelector('#tiara-input');
        const messages = widget.querySelector('#tiara-messages');

        const setOpen = (isOpen) => {
            panel.classList.toggle('is-open', isOpen);
            panel.setAttribute('aria-hidden', String(!isOpen));
            panel.inert = !isOpen;
            fab.setAttribute('aria-expanded', String(isOpen));
            fab.setAttribute('aria-label', isOpen ? 'Close Tiara portfolio assistant' : 'Open Tiara portfolio assistant');
            if (isOpen) input.focus();
            else fab.focus();
        };

        const addMessage = (text, sender) => {
            const message = document.createElement('div');
            message.className = `tiara-msg ${sender}`;
            message.textContent = text;
            messages.append(message);
            messages.scrollTop = messages.scrollHeight;
        };

        const portfolioReply = (question) => {
            const text = question.toLowerCase();
            if (/project|projek|build/.test(text)) return 'Projek yang dipaparkan termasuk eGovernment budgeting, pengesanan penyakit daun mangga, dan aplikasi Rakanku. Buka halaman Project untuk butiran lanjut.';
            if (/research|kajian|dissertation|thesis/.test(text)) return 'Research yang dipaparkan termasuk kajian AI dalam komposisi muzik, Kupi Borneo, dan impak disinformasi. Lihat halaman Research untuk dokumen.';
            if (/skill|tech|language|kemahiran/.test(text)) return 'Tech stack termasuk C++, Java, JavaScript, HTML, CSS, Bootstrap, MySQL, Oracle, VS Code, NetBeans, Colab, GitHub, Figma, dan Power BI.';
            if (/resume|cv|curriculum/.test(text)) return 'Resume boleh dilihat atau dimuat turun dari halaman Resume.';
            if (/contact|email|phone|telefon/.test(text)) return 'Maklumat hubungan ada di halaman Contact.';
            if (/spotify|music|muzik|playlist/.test(text)) return 'Ada pilihan playlist Spotify secara rawak di bahagian bawah halaman utama. Tekan Shuffle playlist untuk pilihan lain.';
            if (/who|siapa|about|tentang/.test(text)) return 'Suffian ialah pelajar Computer Science yang berminat dalam software development, system design, dan teknologi.';
            return 'Saya boleh bantu cari maklumat tentang projek, research, skills, resume, atau contact dalam portfolio ini.';
        };

        const getReply = async (question) => {
            const endpoint = window.TIARA_CHAT_ENDPOINT;
            if (typeof endpoint !== 'string' || !endpoint.trim()) {
                return portfolioReply(question);
            }

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: question, page: window.location.pathname })
            });
            if (!response.ok) throw new Error('Chat service request failed');
            const result = await response.json();
            if (typeof result.reply !== 'string' || !result.reply.trim()) throw new Error('Chat response is empty');
            return result.reply.trim();
        };

        fab.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
        close.addEventListener('click', () => setOpen(false));
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false);
        });

        let touchStartX = 0;
        let touchStartY = 0;
        let touchStartedOnFab = false;
        document.addEventListener('touchstart', (event) => {
            const touch = event.changedTouches[0];
            touchStartX = touch.clientX;
            touchStartY = touch.clientY;
            touchStartedOnFab = Boolean(event.target.closest('#tiara-fab'));
        }, { passive: true });

        document.addEventListener('touchend', (event) => {
            const touch = event.changedTouches[0];
            const deltaX = touch.clientX - touchStartX;
            const deltaY = touch.clientY - touchStartY;
            if (Math.abs(deltaX) < 70 || Math.abs(deltaX) < Math.abs(deltaY)) return;

            const isOpen = panel.classList.contains('is-open');
            const startedInsidePanel = panel.contains(event.target);
            if (!isOpen && deltaX < 0 && (touchStartedOnFab || touchStartX > window.innerWidth - 80)) {
                setOpen(true);
            } else if (isOpen && deltaX > 0 && startedInsidePanel) {
                setOpen(false);
            }
        }, { passive: true });

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const question = input.value.trim();
            if (!question) return;

            addMessage(question, 'user');
            input.value = '';
            input.disabled = true;
            const sendButton = form.querySelector('button[type="submit"]');
            sendButton.disabled = true;

            try {
                addMessage(await getReply(question), 'bot');
            } catch {
                addMessage('Maaf, servis chat tak dapat dicapai sekarang. Cuba lagi sebentar.', 'bot');
            } finally {
                input.disabled = false;
                sendButton.disabled = false;
                input.focus();
            }
        });
    };

    // Apply the saved preference before the page is painted when possible.
    setTheme(getSavedTheme(), false);

    const initializePage = () => {
        updateThemeButtons();
        initializeSpotifyShuffle();
        initializeTiaraChat();

        const header = document.querySelector('header');
        if (header) {
            const syncHeaderOnScroll = () => {
                header.classList.toggle('is-scrolled', window.scrollY > 24);
            };

            syncHeaderOnScroll();
            window.addEventListener('scroll', syncHeaderOnScroll, { passive: true });
        }

        document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
            button.addEventListener('click', () => {
                const nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
                setTheme(nextTheme);
            });
        });

        // Keep open tabs in sync if the preference changes in another tab.
        window.addEventListener('storage', (event) => {
            if (event.key === themeStorageKey) {
                setTheme(event.newValue, false);
            }
        });

        const year = document.getElementById('year');
        if (year) {
            year.textContent = new Date().getFullYear();
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializePage, { once: true });
    } else {
        initializePage();
    }
})();

function filterProjects(status) {
    document.querySelectorAll('.project-card').forEach((card) => {
        const cardStatus = card.getAttribute('data-status');
        card.hidden = status !== 'all' && cardStatus !== status;
    });
}
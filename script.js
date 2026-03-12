// Database locale degli articoli per la simulazione della ricerca
const articlesDatabaseRaw = [
    {
        "title": "Hansi Flick: La Rinascita del Barcellona",
        "category": "Sport",
        "tag": "Analisi",
        "excerpt": "Hansi Flick sta trasformando il Barcellona con un gioco verticale e aggressivo. Scopriamo come.",
        "img": "49d833e4-f356-48d2-a531-60976e4364ba.jfif",
        "link": "sport.html",
        "fullText": `Hansi Flick e il suo gioco. Il gioco di Hansi Flick è uno dei più interessanti e curiosi d’Europa. Hans Dieter Flick nasce in Germania nel 1965. Dopo una carriera da calciatore al Bayern e Colonia, inizia quella da tecnico. Al Bayern vince il SEXTUPLE nel 2020. Dal 2024 è al Barcellona, dove ha portato un gioco offensivo e aggressivo basato sul Gegenpressing.`
    },
    {
        "title": "Il Parma dei Giovani e la presidenza Manenti",
        "category": "Sport",
        "tag": "Serie A",
        "excerpt": "Il ricordo della presidenza Manenti e il fallimento del Parma nel 2015.",
        "img": "manenti_profile.jpg",
        "link": "sport.html",
        "fullText": `La presidenza Manenti e il fallimento del Parma. Giampietro Manenti acquistò il Parma per 1 euro nel 2015. La sua gestione fu caratterizzata da promesse mai mantenute e conferenze stampa surreali. Il 18 marzo 2015 fu arrestato e il Parma dichiarato fallito.`
    },
    {
        "title": "Il Maracanazo: Una Ferita Aperta",
        "category": "Sport",
        "tag": "Storia",
        "excerpt": "Il 16 luglio 1950 il Brasile perse il Mondiale in casa contro l'Uruguay.",
        "img": "maracanazo_history.jpg",
        "link": "sport.html",
        "fullText": `Il Maracanazo. Il 16 luglio 1950, allo stadio Maracanà, il Brasile perse la finale del Mondiale contro l'Uruguay per 2-1. Fu una tragedia nazionale per il popolo brasiliano, passata alla storia come una delle più grandi sorprese del calcio.`
    },
    {
        "title": "Cime Tempestose: Una Recensione",
        "category": "Cinema",
        "tag": "Recensione",
        "excerpt": "Il nuovo film diretto da Emerald Fennell che riprende il romanzo di Emily Bronte.",
        "img": "b6b5b384-4888-446b-a84e-fdd7069d6ac3.jfif",
        "link": "cinema.html",
        "fullText": `Cime Tempestose – Redazione Cinema. Il nuovo film di Emerald Fennell ripercorre il tormentato amore tra Heathcliff e Catherine. Un film che esplora sentimenti oscuri e passioni travolgenti in una brughiera inglese cupa e affascinante.`
    },
    {
        "title": "Scuola e videogiochi, opposti o coincidenti?",
        "category": "Videogiochi",
        "tag": "Riflessione",
        "excerpt": "Una riflessione su come i videogiochi come Uncharted possano essere educativi.",
        "img": "87e20958-928b-4d25-9252-120d9f99c40e.jfif",
        "link": "videogiochi.html",
        "fullText": `Scuola e videogiochi. Giochiamo per svago ma anche per imparare. Titoli come Uncharted o Assassin's Creed offrono spunti storici e culturali che possono integrare lo studio tradizionale.`
    },
    {
        "title": "La Bellavita di Artie 5ive",
        "category": "Musica",
        "tag": "Recensione Album",
        "excerpt": "Recensione dell'album 'La Bellavita' pubblicato nel 2025.",
        "img": "5e7b36fc-95b0-4cb1-afcc-89e43938d108.jfif",
        "link": "musica.html",
        "fullText": `LA BELLAVITA. Progetto di Artie 5ive che racconta la sua ascesa al successo. Con brani come 'Montecarlo' e 'Ogni amico mio', l'artista esplora temi di rivalsa e lealtà.`
    },
    {
        "title": "Anche gli eroi muoiono - Kid Yugi",
        "category": "Musica",
        "tag": "Recensione Album",
        "excerpt": "Il ritorno di Kid Yugi con un album crudo e introspettivo.",
        "img": "8d8e509c-61fc-4221-9be2-bab2057a5e86.jfif",
        "link": "musica.html",
        "fullText": `RECENSIONE: ANCHE GLI EROI MUOIONO. Kid Yugi torna con un lavoro potente, citando classici e vita di strada. Spiccano 'Davide e Golia' e 'La violenza necessaria'.`
    },
    {
        "title": "Dolce Vita - Shiva",
        "category": "Musica",
        "tag": "Recensione Album",
        "excerpt": "L'album della rivincita di Shiva pubblicato nel 2021.",
        "img": "0ee88205-fa7f-40d1-afd2-0966d7a6f364.jfif",
        "link": "musica.html",
        "fullText": `Dolce Vita è l'album che segna il ritorno di Shiva. Dodici tracce che spaziano dalla vita di strada al lusso, con collaborazioni internazionali come Lil Baby.`
    },
    {
        "title": "Heroes & Villains - Metro Boomin",
        "category": "Musica",
        "tag": "Recensione Album",
        "excerpt": "Un viaggio cinematografico tra eroi e cattivi.",
        "img": "8d0b2472-63a9-4251-92ea-2f468cb2595e.jfif",
        "link": "musica.html",
        "fullText": `HEROES & VILLAINS. Metro Boomin crea un'opera coesa e atmosferica, con transizioni perfette e le voci di Future e Travis Scott.`
    },
    {
        "title": "Aftersun - Il ricordo di un'estate",
        "category": "Cinema",
        "tag": "Recensione",
        "excerpt": "Un film delicato sul rapporto padre-figlia e la salute mentale.",
        "img": "aftersun_movie_poster_1773352108336.png",
        "link": "cinema.html",
        "fullText": `AFTERSUN. Charlotte Wells dirige una storia toccante su una vacanza in Grecia che diventa l'ultimo ricordo felice di un padre e una figlia.`
    },
    {
        "title": "Uncharted: Il Film",
        "category": "Cinema",
        "tag": "Recensione",
        "excerpt": "L'avventura di Nathan Drake arriva sul grande schermo.",
        "img": "4077b8ab-a9cc-46c5-954c-8204bb184fb9.jfif",
        "link": "cinema.html",
        "fullText": `UNCHARTED: IL FILM. Tom Holland e Mark Wahlberg interpretano Nate e Sully in cerca del tesoro di Magellano. Un'avventura leggera e spettacolare.`
    },
    {
        "title": "Intervista: Prof.ssa Ferraro",
        "category": "Attualità Segrè",
        "tag": "Intervista",
        "excerpt": "Quattro chiacchiere con Rossella Ferraro sulla passione per l'informatica.",
        "img": "prof_ferraro.png",
        "link": "attualita-segre.html",
        "fullText": `INTERVISTA PROF FERRARO. La prof racconta come la sua passione per l'informatica sia diventata un lavoro e l'importanza del linguaggio nella programmazione.`
    },
    {
        "title": "Intervista: Prof. Russo",
        "category": "Attualità Segrè",
        "tag": "Intervista",
        "excerpt": "Il ruolo di docente e vicepreside tra responsabilità e sfide.",
        "img": "prof_russo_profile_1773352136360.png",
        "link": "attualita-segre.html",
        "fullText": `INTERVISTA AL PROF RUSSO. Luigi Russo parla delle sfide della scuola di oggi e della gestione dei rapporti interpersonali nel suo ruolo di vicepreside.`
    },
    {
        "title": "Intervista: Prof. Farina",
        "category": "Attualità Segrè",
        "tag": "Intervista",
        "excerpt": "Matematica, fisica e il futuro dell'Intelligenza Artificiale.",
        "img": "prof_farina_profile_1773352213555.png",
        "link": "attualita-segre.html",
        "fullText": `INTERVISTA PROF FARINA. Il prof Farina discute l'importanza della logica e come le nuove tecnologie stiano cambiando l'apprendimento delle materie scientifiche.`
    },
    {
        "title": "Intervista: Prof.ssa Fioretto",
        "category": "Attualità Segrè",
        "tag": "Intervista",
        "excerpt": "L'importanza dell'inglese e i nuovi metodi di insegnamento coinvolgenti.",
        "img": "prof_fioretto_profile_1773352228406.png",
        "link": "attualita-segre.html",
        "fullText": `INTERVISTA PROF.SSA FIORETTO. Alice Fioretto spiega perché l'inglese è fondamentale in un mondo globalizzato e come usa musica e film per le sue lezioni.`
    },
    {
        "title": "Intervista: Prof. Liccardo",
        "category": "Attualità Segrè",
        "tag": "Intervista",
        "excerpt": "Sviluppare lo spirito critico attraverso lo studio delle scienze naturali.",
        "img": "prof_liccardo_profile_1773352322840.png",
        "link": "attualita-segre.html",
        "fullText": `INTERVISTA PROF LICCARDO. Il prof Liccardo sottolinea come le scienze aiutino a capire il mondo circostante e stimolino la curiosità degli studenti.`
    },
    {
        "title": "Intervista: Prof.ssa Parigiano",
        "category": "Attualità Segrè",
        "tag": "Intervista",
        "excerpt": "L'amore per le Lettere e l'incontro con i grandi classici.",
        "img": "prof_fioretto_profile_1773352228406.png",
        "link": "attualita-segre.html",
        "fullText": `INTERVISTA PROF.SSA PARIGIANO. La professoressa parla della bellezza di insegnare letteratura e del suo legame con autori come Pirandello e Leopardi.`
    },
    {
        "title": "Intervista: Prof.ssa Palma",
        "category": "Attualità Segrè",
        "tag": "Intervista",
        "excerpt": "Il valore del Latino come lingua viva e formatrice del pensiero.",
        "img": "prof_ferraro_generic_1773349901903.png",
        "link": "attualita-segre.html",
        "fullText": `INTERVISTA PROF.SSA PALMA. La prof Palma rivendica il valore del latino non solo come grammatica, ma come radice culturale e strumento logico per gli studenti.`
    }
];

const articlesDatabase = articlesDatabaseRaw.map((a, i) => ({ 
    ...a, 
    id: `art-${i}`,
    link: `articolo.html?id=art-${i}`
}));

document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('toggleBtn');
    const searchBtnIcon = document.getElementById('searchBtnIcon');
    const searchInput = document.getElementById('searchInput');
    const searchSubmit = document.getElementById('searchSubmit');

    // Function to toggle the sidebar
    const toggleSidebar = () => {
        if (!sidebar) return;
        const isExpanded = sidebar.classList.toggle('expanded');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', isExpanded);
        if (isExpanded && searchInput) {
            setTimeout(() => { searchInput.focus(); }, 400);
        } else if (searchInput) {
            searchInput.blur();
        }
    };

    if (toggleBtn) toggleBtn.addEventListener('click', toggleSidebar);
    if (searchBtnIcon) searchBtnIcon.addEventListener('click', toggleSidebar);

    // ==========================================
    // LOGICA PAGINA CATEGORIA
    // ==========================================
    const categoryContainer = document.getElementById('categoryArticlesContainer');
    if (categoryContainer) {
        let currentCategory = "";
        const pathname = window.location.pathname.toLowerCase();
        if (pathname.includes('cinema.html')) currentCategory = 'Cinema';
        else if (pathname.includes('sport.html')) currentCategory = 'Sport';
        else if (pathname.includes('musica.html')) currentCategory = 'Musica';
        else if (pathname.includes('videogiochi.html')) currentCategory = 'Videogiochi';
        else if (pathname.includes('attualita-segre.html')) currentCategory = 'Attualità Segrè';

        if (currentCategory) {
            const categoryArticles = articlesDatabase.filter(a => a.category === currentCategory);
            if (categoryArticles.length > 0) {
                let htmlContent = '';
                categoryArticles.forEach((article, index) => {
                    htmlContent += `
                        <a href="${article.link}" class="article-card" style="animation-delay: ${index * 0.1}s">
                            <div class="article-image" style="background-image: url('${article.img}');"></div>
                            <div class="article-content">
                                <span class="article-tag">${article.tag}</span>
                                <span class="article-tag" style="background:#0F3859; margin-left:5px;">${article.category}</span>
                                <h2 class="article-title">${article.title}</h2>
                                <p class="article-excerpt">${article.excerpt}</p>
                            </div>
                        </a>
                    `;
                });
                categoryContainer.innerHTML = htmlContent;
            } else {
                categoryContainer.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 50px;"><h2 style="color: var(--accent-red); margin-bottom: 20px;">Nessun articolo per questa categoria.</h2></div>`;
            }
        }
    }

    // ==========================================
    // LOGICA PAGINA RISULTATI RICERCA
    // ==========================================
    const searchResultsContainer = document.getElementById('searchResultsContainer');
    if (searchResultsContainer) {
        const urlParams = new URLSearchParams(window.location.search);
        const query = urlParams.get('q')?.toLowerCase() || "";
        const headerTitle = document.getElementById('searchHeaderTitle');
        
        if (query) {
            if (headerTitle) headerTitle.textContent = `Risultati per: "${query}"`;
            
            const results = articlesDatabase.filter(article => 
                article.title.toLowerCase().includes(query) ||
                article.excerpt.toLowerCase().includes(query) ||
                article.category.toLowerCase().includes(query) ||
                (article.fullText && article.fullText.toLowerCase().includes(query))
            );

            if (results.length > 0) {
                let htmlContent = '';
                results.forEach((article, index) => {
                    htmlContent += `
                        <a href="${article.link}" class="article-card" style="animation-delay: ${index * 0.1}s">
                            <div class="article-image" style="background-image: url('${article.img}');"></div>
                            <div class="article-content">
                                <span class="article-tag">${article.tag}</span>
                                <span class="article-tag" style="background:#0F3859; margin-left:5px;">${article.category}</span>
                                <h2 class="article-title">${article.title}</h2>
                                <p class="article-excerpt">${article.excerpt}</p>
                            </div>
                        </a>
                    `;
                });
                searchResultsContainer.innerHTML = htmlContent;
            } else {
                searchResultsContainer.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 50px;"><h2 style="color: var(--text-blue); opacity: 0.5;">Nessun risultato trovato per "${query}".</h2></div>`;
            }
        }
    }

    const performSearch = () => {
        if (!searchInput) return;
        const query = searchInput.value.trim();
        if (query) window.location.href = `risultati.html?q=${encodeURIComponent(query)}`;
    };

    if (searchSubmit) searchSubmit.addEventListener('click', performSearch);
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') performSearch(); });
    }

    // ==========================================
    // LOGICA VISUALIZZAZIONI
    // ==========================================
    const COOLDOWN_MS = 10 * 60 * 1000; 
    const API_NAMESPACE = 'ilpostino_official_v1_live_v2';

    const incrementViewWithCooldownAsync = async (counterName, timestampKey) => {
        let lastVisitTime = parseInt(localStorage.getItem(timestampKey)) || 0;
        const now = Date.now();
        try {
            if (now - lastVisitTime > COOLDOWN_MS) {
                const res = await fetch(`https://api.counterapi.dev/v1/${API_NAMESPACE}/${counterName}/up`);
                const data = await res.json();
                localStorage.setItem(timestampKey, now);
                return data.count;
            } else {
                const res = await fetch(`https://api.counterapi.dev/v1/${API_NAMESPACE}/${counterName}/`);
                if (res.ok) {
                    const data = await res.json();
                    return data.count;
                } else return 0;
            }
        } catch (e) {
            let localViews = parseInt(localStorage.getItem(counterName)) || 0;
            if (now - lastVisitTime > COOLDOWN_MS) {
                localViews++;
                localStorage.setItem(counterName, localViews);
                localStorage.setItem(timestampKey, now);
            }
            return localViews;
        }
    };

    const mainContent = document.querySelector('.main-content');
    if (mainContent && !document.querySelector('.global-view-counter')) {
        const viewCounterDiv = document.createElement('div');
        viewCounterDiv.className = 'global-view-counter';
        viewCounterDiv.innerHTML = `<span class="metric-icon">👁️</span><span class="metric-value" id="viewCount">...</span>`;
        mainContent.parentNode.insertBefore(viewCounterDiv, mainContent);
    }

    const viewCountEl = document.getElementById('viewCount');
    if (viewCountEl) {
        incrementViewWithCooldownAsync('site_views_real', 'last_visit_global_time').then(v => { viewCountEl.textContent = v.toLocaleString('it-IT'); });
    }

    // ==========================================
    // LOGICA PAGINA SINGOLO ARTICOLO
    // ==========================================
    const articleReader = document.getElementById('articleReader');
    const articleError = document.getElementById('articleError');
    if (articleReader) {
        const urlParams = new URLSearchParams(window.location.search);
        const articleId = urlParams.get('id');
        const article = articlesDatabase.find(a => a.id === articleId);

        if (article) {
            articleReader.style.display = 'block';
            if (articleError) articleError.style.display = 'none';
            document.title = `${article.title} - Il Postino`;
            document.getElementById('articleTitle').textContent = article.title;
            document.getElementById('articleTag').textContent = article.tag;
            document.getElementById('articleCategory').textContent = article.category;
            document.getElementById('articleImg').src = article.img;
            
            const body = document.getElementById('articleBody');
            if (article.fullText) {
                body.innerHTML = article.fullText.split('\n').filter(l => l.trim()).map(p => `<p>${p}</p>`).join('');
            }

            const articleViewEl = document.getElementById('articleViewCount');
            if (articleViewEl) {
                incrementViewWithCooldownAsync(`views_real_${article.id}`, `last_visit_real_${article.id}`).then(v => { articleViewEl.textContent = v.toLocaleString('it-IT'); });
            }

            const likeBtn = document.getElementById('articleLikeBtn');
            const likeCountEl = document.getElementById('articleLikeCount');
            const storageKey = `likes_real_${article.id}`;
            const userLikedKey = `user_liked_real_${article.id}`;

            fetch(`https://api.counterapi.dev/v1/${API_NAMESPACE}/${storageKey}/`)
                .then(res => res.ok ? res.json() : {count: 0})
                .then(data => { likeCountEl.textContent = data.count.toLocaleString('it-IT'); });

            if(localStorage.getItem(userLikedKey) === 'true') {
                if (likeBtn) likeBtn.classList.add('liked');
                const heartIcon = likeBtn ? likeBtn.querySelector('.heart-icon') : null;
                if (heartIcon) heartIcon.textContent = '❤️';
            }

            if (likeBtn) {
                likeBtn.addEventListener('click', () => {
                    const heartIcon = likeBtn.querySelector('.heart-icon');
                    let currentlyLiked = localStorage.getItem(userLikedKey) === 'true';
                    if (currentlyLiked) {
                        localStorage.setItem(userLikedKey, 'false');
                        likeBtn.classList.remove('liked');
                        if (heartIcon) heartIcon.textContent = '🤍';
                        fetch(`https://api.counterapi.dev/v1/${API_NAMESPACE}/${storageKey}/down`).then(res => res.json()).then(d => { if(likeCountEl) likeCountEl.textContent = d.count.toLocaleString('it-IT'); });
                    } else {
                        localStorage.setItem(userLikedKey, 'true');
                        likeBtn.classList.add('liked');
                        if (heartIcon) heartIcon.textContent = '❤️';
                        fetch(`https://api.counterapi.dev/v1/${API_NAMESPACE}/${storageKey}/up`).then(res => res.json()).then(d => { if(likeCountEl) likeCountEl.textContent = d.count.toLocaleString('it-IT'); });
                    }
                });
            }
        } else {
            if (articleReader) articleReader.style.display = 'none';
            if (articleError) articleError.style.display = 'block';
        }
    }
});

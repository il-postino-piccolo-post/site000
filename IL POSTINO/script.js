// Database locale degli articoli per la simulazione della ricerca
const articlesDatabaseRaw = [
    // CINEMA
    { title: "I 10 Film più attesi dell'anno", category: "Cinema", tag: "Recensione", excerpt: "Scopri le pellicole che conquisteranno il botteghino in questa nuova emozionante stagione cinematografica.", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop", link: "cinema.html" },
    { title: "La Notte degli Oscar: I Vincitori", category: "Cinema", tag: "Awards", excerpt: "Tutti i premi, i discorsi e i momenti indimenticabili della notte più importante per il cinema internazionale.", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800&auto=format&fit=crop", link: "cinema.html" },
    { title: "Incontro con il grande Regista", category: "Cinema", tag: "Intervista", excerpt: "Quattro chiacchiere sul set del suo ultimo film che sta già facendo discutere la critica e il pubblico.", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop", link: "cinema.html" },
    { title: "Trailer: Il nuovo Thriller psicologico", category: "Cinema", tag: "Prossimamente", excerpt: "Guardiamo insieme le prime immagini esclusive del film che promette di tenervi incollati alla sedia.", img: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=800&auto=format&fit=crop", link: "cinema.html" },
    
    // MUSICA
    { title: "Sanremo: Le pagelle della serata", category: "Musica", tag: "Novità", excerpt: "I voti, i migliori look e i brani che probabilmente diventeranno i tormentoni della prossima estate.", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop", link: "musica.html" },
    { title: "Tour Mondiale: Le tappe Italiane", category: "Musica", tag: "Concerti", excerpt: "La leggendaria Rock Band annuncia 3 date nel nostro paese. I biglietti sono già andati a ruba!", img: "https://images.unsplash.com/photo-1493225457124-a1a2a5956093?q=80&w=800&auto=format&fit=crop", link: "musica.html" },
    { title: "Il ritorno alle origini del Pop", category: "Musica", tag: "Recensione Album", excerpt: "Abbiamo ascoltato in anteprima il nuovo disco e vi raccontiamo perché dovreste inserirlo nelle vostre playlist.", img: "https://images.unsplash.com/photo-1458560871784-56d23406c091?q=80&w=800&auto=format&fit=crop", link: "musica.html" },
    { title: "I 5 artisti emergenti da seguire", category: "Musica", tag: "Underground", excerpt: "La scena Indie è in fermento. Ecco i nomi su cui puntare per il prossimo anno.", img: "https://images.unsplash.com/photo-1470229722913-7c090be5c5b1?q=80&w=800&auto=format&fit=crop", link: "musica.html" },
    
    // VIDEOGIOCHI
    { title: "Nuova generazione alle porte", category: "Videogiochi", tag: "Hardware", excerpt: "Svelate le specifiche tecniche e il design della console più chiacchierata dell'anno.", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop", link: "videogiochi.html" },
    { title: "Epic Quest 3: Un capolavoro?", category: "Videogiochi", tag: "Recensione", excerpt: "Il nostro verdetto finale sul gioco di ruolo action che sta tenendo svegli i giocatori in tutto il mondo.", img: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=800&auto=format&fit=crop", link: "videogiochi.html" },
    { title: "I campioni del mondo si confermano", category: "Videogiochi", tag: "Esports", excerpt: "Una finale da brivido decreta i vincitori del torneo mondiale di quest'anno, con montepremi record.", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop", link: "videogiochi.html" },
    { title: "Il fascino intramontabile dei 16-bit", category: "Videogiochi", tag: "Retrogaming", excerpt: "Perché i titoli arcade degli anni '90 continuano ad essere ampiamente giocati dalle nuove generazioni.", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop", link: "videogiochi.html" },

    // SPORT
    { title: "Il Derby della Madonnina: Le formazioni", category: "Sport", tag: "Calcio", excerpt: "Chi scenderà in campo stasera? Le possibili scelte degli allenatori per una sfida che vale la vetta della classifica.", img: "https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=800&auto=format&fit=crop", link: "sport.html" },
    { title: "Vittoria Azzurra nell'Open", category: "Sport", tag: "Tennis", excerpt: "Una prestazione storica porta il nostro tennista in finale dopo un match durato quasi quattro ore.", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop", link: "sport.html" },
    { title: "I record della velocità", category: "Sport", tag: "Olimpiadi", excerpt: "Analisi sui tempi mozzafiato registrati in pista dagli atleti in questa gloriosa edizione dei giochi.", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800&auto=format&fit=crop", link: "sport.html" },
    { title: "Gran Premio sotto la pioggia", category: "Sport", tag: "Motori", excerpt: "La strategia ai box e i colpi di scena che hanno reso indimenticabile l'ultimo circuito.", img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop", link: "sport.html" },

    // ATTUALITA' SEGRE'
    { title: "I segreti della New Economy", category: "Attualità Segrè", tag: "Inchiesta", excerpt: "Un'indagine approfondita sui flussi finanziari nascosti dietro i più recenti successi tecnologici.", img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop", link: "attualita-segre.html" },
    { title: "Summit Internazionale: L'Accordo Trovato", category: "Attualità Segrè", tag: "Politica Estera", excerpt: "Cosa cambia davvero dopo l'incontro dei leader mondiali a Bruxelles? Tutti i punti della risoluzione.", img: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=800&auto=format&fit=crop", link: "attualita-segre.html" },
    { title: "La città che cambia pelle", category: "Attualità Segrè", tag: "Cronaca Locale", excerpt: "Tra proteste e nuovi piani regolatori, un racconto dal vivo di come i cittadini vivono la trasformazione urbana.", img: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?q=80&w=800&auto=format&fit=crop", link: "attualita-segre.html" },
    { title: "L'informazione al tempo dei Social", category: "Attualità Segrè", tag: "Editoriale", excerpt: "Una riflessione sul nostro modo di consumare le notizie e su come riconoscere le fonti affidabili.", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop", link: "attualita-segre.html" }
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
        const isExpanded = sidebar.classList.toggle('expanded');
        
        // Ensure accessibility attributes are updated
        toggleBtn.setAttribute('aria-expanded', isExpanded);

        // If expanded, focus the search input after the transition ends
        if (isExpanded) {
            setTimeout(() => {
                searchInput.focus();
            }, 400); // 400ms matches CSS transition length
        } else {
            searchInput.blur();
        }
    };

    // Event listeners for toggle action
    toggleBtn.addEventListener('click', toggleSidebar);
    
    // Clicking the glass icon in the collapsed view should expand the sidebar
    searchBtnIcon.addEventListener('click', toggleSidebar);

    // Esegui la navigazione verso la pagina dei risultati
    const performSearch = () => {
        const query = searchInput.value.trim();
        if (query) {
            // Reindirizza alla pagina risultati con la query string
            window.location.href = `risultati.html?q=${encodeURIComponent(query)}`;
        }
    };

    searchSubmit.addEventListener('click', performSearch);
    
    // Allow 'Enter' key to submit search
    searchInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            performSearch();
        }
    });

    // Sub-menu click handler to close sidebar on navigation
    const categoryLinks = document.querySelectorAll('.categories-list a');
    categoryLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Allows normal HTML navigation, just cleans up the UI
            sidebar.classList.remove('expanded');
        });
    });

    // ==========================================
    // LOGICA PAGINA RISULTATI (risultati.html)
    // ==========================================
    const resultsContainer = document.getElementById('searchResultsContainer');
    const searchHeaderTitle = document.getElementById('searchHeaderTitle');
    
    if (resultsContainer) {
        // Estrai la query dall'URL
        const urlParams = new URLSearchParams(window.location.search);
        const query = urlParams.get('q');

        if (query) {
            // Mostra il testo cercato nell'header
            searchHeaderTitle.textContent = `Risultati per: "${query}"`;
            searchInput.value = query; // pre-compila la barra laterale

            const lowerQuery = query.toLowerCase();

            // Filtra il database per titolo, tag, categoria o estratto
            const filteredArticles = articlesDatabase.filter(article => 
                article.title.toLowerCase().includes(lowerQuery) ||
                article.tag.toLowerCase().includes(lowerQuery) ||
                article.category.toLowerCase().includes(lowerQuery) ||
                article.excerpt.toLowerCase().includes(lowerQuery)
            );

            // Costruisci le carte
            if (filteredArticles.length > 0) {
                let htmlContent = '';
                filteredArticles.forEach((article, index) => {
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
                resultsContainer.innerHTML = htmlContent;
            } else {
                resultsContainer.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 50px;">
                        <h2 style="color: var(--accent-red); margin-bottom: 20px;">Nessun risultato rilevante trovato.</h2>
                        <p style="font-size: 1.2rem; opacity: 0.8;">Prova a cercare termini come "Cinema", "Sanremo", "Tennis", o un argomento specifico tra le nostre redazioni.</p>
                    </div>
                `;
            }
        }
    }

    // ==========================================
    // LOGICA VISUALIZZAZIONI (IN ALTO A SINISTRA) CON COOLDOWN (1 MINUTO)
    // ==========================================
    const COOLDOWN_MS = 60 * 1000; // 1 minuto in millisecondi

    // Funzione helper per incrementare le visite con cooldown
    const incrementViewWithCooldown = (storageKey, timestampKey) => {
        let views = parseInt(localStorage.getItem(storageKey)) || 0;
        let lastVisitTime = parseInt(localStorage.getItem(timestampKey)) || 0;
        const now = Date.now();

        // Se è la prima visita o è passato più di 1 minuto dall'ultima volta
        if (now - lastVisitTime > COOLDOWN_MS) {
            views++;
            localStorage.setItem(storageKey, views);
            localStorage.setItem(timestampKey, now); // Aggiorna l'orario al momento corrente
        }
        return views;
    };

    const mainContent = document.querySelector('.main-content');
    if (mainContent && !document.querySelector('.global-view-counter')) {
        const viewCounterDiv = document.createElement('div');
        viewCounterDiv.className = 'global-view-counter';
        viewCounterDiv.title = 'Visualizzazioni totali del sito (si aggiorna ogni minuto)';
        viewCounterDiv.innerHTML = `<span class="metric-icon">👁️</span><span class="metric-value" id="viewCount">0</span>`;
        mainContent.parentNode.insertBefore(viewCounterDiv, mainContent);
    }

    const viewCountEl = document.getElementById('viewCount');
    if (viewCountEl) {
        // Incrementa visite globali
        const globalViews = incrementViewWithCooldown('site_views_real', 'last_visit_global_time');
        viewCountEl.textContent = globalViews.toLocaleString('it-IT');
    }

    // Intercetta click su qualsoasi carta articolo per portarlo alla pagina dinamica
    document.querySelectorAll('.article-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const titleEl = card.querySelector('.article-title');
            if(titleEl) {
                const title = titleEl.textContent;
                const article = articlesDatabase.find(a => a.title === title);
                if(article) {
                    e.preventDefault();
                    window.location.href = article.link;
                }
            }
        });
    });

    // ==========================================
    // LOGICA PAGINA SINGOLO ARTICOLO (articolo.html)
    // ==========================================
    const articleReader = document.getElementById('articleReader');
    if (articleReader) {
        const urlParams = new URLSearchParams(window.location.search);
        const articleId = urlParams.get('id');
        const article = articlesDatabase.find(a => a.id === articleId);

        if (article) {
            articleReader.style.display = 'block';
            document.title = `${article.title} - Il Postino`;
            document.getElementById('articleTitle').textContent = article.title;
            document.getElementById('articleTag').textContent = article.tag;
            document.getElementById('articleCategory').textContent = article.category;
            document.getElementById('articleImg').src = article.img;
            
            // Genera testo corposo e formattato dinamicamente basandosi sui dati a disposizione
            const paragraphs = [
                `<strong>${article.excerpt}</strong>`,
                `L'argomento di cui parliamo oggi, all'interno della categoria <em>${article.category}</em>, rappresenta uno dei punti più caldi del momento. Le discussioni si sono accese fin dalle prime indiscrezioni e ora possiamo finalmente sviscerare i dettagli in merito a "${article.title}".`,
                `Molti esperti del settore hanno espresso opinioni contrastanti. C'è chi ritiene che questa novità porterà una rivoluzione nel modo in cui concepiamo questo mondo, e chi invece invita alla cautela, sottolineando come ci siano ancora molte sfide da superare prima di poter trarre conclusioni affrettate. L'analisi dei trend di ricerca mostra un picco inusuale d'interesse.`,
                `Nel corso degli ultimi giorni abbiamo raccolto decine di testimonianze e incrociato i dati a nostra disposizione. Quello che emerge è un quadro sfaccettato e incredibilmente denso: da un lato le imponenti aspettative del pubblico, dall'altro la pressione e la responsabilità di mantenere le promesse fatte. Un elemento cruciale da considerare, per i più attenti, è come il mercato generale risponderà a questa mossa.`,
                `In conclusione, l'argomento "${article.title}" non si esaurisce qui. Continueremo a monitorare la situazione passo dopo passo e vi terremo costantemente aggiornati sulle prossime evoluzioni. Restate sintonizzati per ulteriori novità.`
            ];
            
            document.getElementById('articleBody').innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('');

            // Gestione Visualizzazioni per QUESTO specifico articolo
            const articleViewEl = document.getElementById('articleViewCount');
            if (articleViewEl) {
                const articleViewsKey = `views_real_${article.id}`;
                const articleTimeKey = `last_visit_real_${article.id}`;
                const articleViews = incrementViewWithCooldown(articleViewsKey, articleTimeKey);
                articleViewEl.textContent = articleViews.toLocaleString('it-IT');
            }

            // Gestione dei Mi Piace seri per QUESTO specifico articolo
            const likeBtn = document.getElementById('articleLikeBtn');
            const likeCountEl = document.getElementById('articleLikeCount');
            const storageKey = `likes_real_${article.id}`;
            const userLikedKey = `user_liked_real_${article.id}`;

            let currentLikes = parseInt(localStorage.getItem(storageKey)) || 0;
            likeCountEl.textContent = currentLikes.toLocaleString('it-IT');

            if(localStorage.getItem(userLikedKey) === 'true') {
                likeBtn.classList.add('liked');
                likeBtn.querySelector('.heart-icon').textContent = '❤️';
            }

            likeBtn.addEventListener('click', () => {
                let likes = parseInt(localStorage.getItem(storageKey)) || 0;
                const heartIcon = likeBtn.querySelector('.heart-icon');
                
                if (localStorage.getItem(userLikedKey) === 'true') {
                    likes--;
                    localStorage.setItem(userLikedKey, 'false');
                    likeBtn.classList.remove('liked');
                    heartIcon.getContext? heartIcon.textContent = '🤍' : heartIcon.innerHTML = '🤍';
                } else {
                    likes++;
                    localStorage.setItem(userLikedKey, 'true');
                    likeBtn.classList.add('liked');
                    heartIcon.getContext? heartIcon.textContent = '❤️' : heartIcon.innerHTML = '❤️';
                    
                    heartIcon.style.animation = 'none';
                    heartIcon.offsetHeight;
                    heartIcon.style.animation = null;
                }
                
                localStorage.setItem(storageKey, likes);
                likeCountEl.textContent = likes.toLocaleString('it-IT');
            });

        } else {
            const err = document.getElementById('articleError')
            if(err) err.style.display = 'block';
        }
    }

    // Note for User regarding Logo animation
    console.info("Info: The logo animation uses CSS transforms on the entire image block to simulate pedaling (wobble/bounce).");
});

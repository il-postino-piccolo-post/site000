import json
import re

with open('extracted_docx.txt', 'r', encoding='utf-8') as f:
    raw_texts = f.read()

# Parse the text file
files = raw_texts.split("===")
data = {}
current_file = None
for part in files:
    part = part.strip()
    if part.endswith(".docx"):
        current_file = part
    elif current_file:
        data[current_file] = part
        current_file = None

articles = []

# Map texts
# Sport
flick = data.get("Articolo per giornale 2.docx", "")
articles.append({
    "title": "Hansi Flick e il suo gioco",
    "category": "Sport",
    "tag": "Calcio",
    "excerpt": "Il gioco di Hansi Flick è uno dei più interessanti e curiosi d’Europa, ma chi è davvero?",
    "img": "https://images.unsplash.com/photo-1518605368461-1e1252220a4c?auto=format&fit=crop&w=800&q=80",
    "link": "sport.html",
    "fullText": flick
})

parma = data.get("Articolo per il giornale corretto.docx", "")
articles.append({
    "title": "La presidenza Manenti e il fallimento del Parma",
    "category": "Sport",
    "tag": "Calcio",
    "excerpt": "Di presentazioni sobrie ne ho viste tante, ma la sua le batte tutte. Ripercorriamo il crollo del Parma.",
    "img": "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=800&q=80",
    "link": "sport.html",
    "fullText": parma
})

maracanazo = data.get("Il Maracanazo (1) corretto.docx", "")
articles.append({
    "title": "Il Maracanazo",
    "category": "Sport",
    "tag": "Calcio Storico",
    "excerpt": "La bellezza è ottima per gli spettatori, ma la lotta e la determinazione vincono le partite.",
    "img": "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80",
    "link": "sport.html",
    "fullText": maracanazo
})

# Cinema
cime = data.get("Cime Tempestose.docx", "")
articles.append({
    "title": "Cime Tempestose",
    "category": "Cinema",
    "tag": "Recensione",
    "excerpt": "Il nuovo film diretto da Emerald Fennell che riprende la storia del famoso romanzo di Emily Bronte.",
    "img": "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80",
    "link": "cinema.html",
    "fullText": cime
})

# Videogiochi
scuola = data.get("christian damone corretto.docx", "")
articles.append({
    "title": "Scuola e videogiochi, opposti o coincidenti?",
    "category": "Videogiochi",
    "tag": "Riflessione",
    "excerpt": "Giochiamo per svago, per divertirci, per acculturarci e per ciò che ci insegnano. Una riflessione su Uncharted e Assassin's Creed.",
    "img": "016bed86-0176-4a17-9bae-2f630b53e4da.jfif",
    "link": "videogiochi.html",
    "fullText": scuola
})

# Musica
bellavita = data.get("LA BELLAVITA Felice De Vita.docx", "")
articles.append({
    "title": "La Bellavita di Artie 5ive",
    "category": "Musica",
    "tag": "Recensione Album",
    "excerpt": "La Bellavita di Artie 5ive è un progetto che espone la fame del successo dell’artista. Analizziamo le tracce.",
    "img": "https://images.unsplash.com/photo-1493225457124-a1a2a5956093?auto=format&fit=crop&w=800&q=80",
    "link": "musica.html",
    "fullText": bellavita
})

kidyugi = data.get("RECENSIONE KID YUGI VINCENZO PIROZZI.docx", "")
articles.append({
    "title": "Anche gli eroi muoiono - Kid Yugi",
    "category": "Musica",
    "tag": "Recensione Album",
    "excerpt": "Il ritorno di Kid Yugi dopo Tutti i Nomi del Diavolo. Dalla violenza necessaria a Davide e Golia.",
    "img": "b1405765-4434-440f-913e-c77729c822d6.jfif", # just picking a random valid if none, or unsplash
    "link": "musica.html",
    "fullText": kidyugi
})

shiva = data.get("Roberta Guarino.docx", "")
articles.append({
    "title": "Dolce Vita - Shiva",
    "category": "Musica",
    "tag": "Recensione Album",
    "excerpt": "Dolce vita è il terzo album in studio del rapper italiano Shiva. L'album della rivincita.",
    "img": "41b2017d-a2c0-4a28-9b0c-04f4a0a1c038.jfif",
    "link": "musica.html",
    "fullText": shiva
})

# Attualita Segre
ferraro = data.get("INTERVISTA PROF FERRARO.docx", "")
articles.append({
    "title": "Intervista: Prof.ssa Ferraro",
    "category": "Attualità Segrè",
    "tag": "Intervista",
    "excerpt": "Quattro chiacchiere con Rossella Ferraro, prof di informatica, sulla programmazione e il metodo di studio.",
    "img": "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=800&q=80",
    "link": "attualita-segre.html",
    "fullText": ferraro
})

# Now load script.js and replace the articlesDatabaseRaw
with open('script.js', 'r', encoding='utf-8') as f:
    js_content = f.read()

# Construct the JS array string
articles_js = "const articlesDatabaseRaw = [\n"
for a in articles:
    articles_js += "    " + json.dumps(a, ensure_ascii=False) + ",\n"
articles_js += "];"

# Replace the array
js_content = re.sub(
    r'const articlesDatabaseRaw = \[.*?\];', 
    articles_js.replace('\\', '\\\\'), # ensure regex replacement doesn't eat escapes
    js_content, 
    flags=re.DOTALL
)

# Also fix the replacement back for any escaped slashes
js_content = js_content.replace("\\\\", "\\")

# Now inject the category logical loader
category_loader = """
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
                categoryContainer.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 50px;">
                        <h2 style="color: var(--accent-red); margin-bottom: 20px;">Nessun articolo per questa categoria.</h2>
                        <p style="font-size: 1.2rem; opacity: 0.8;">La redazione è in fase di aggiornamento!</p>
                    </div>
                `;
            }
        }
    }
"""

if "// LOGICA PAGINA CATEGORIA" not in js_content:
    js_content = js_content.replace('// Esegui la navigazione verso la pagina dei risultati', category_loader + '\n    // Esegui la navigazione verso la pagina dei risultati')

# Update the articleReader dynamic generation to use fullText!
reader_replacement = """
            if (article.fullText) {
                const lines = article.fullText.split('\\n').filter(l => l.trim().length > 0);
                document.getElementById('articleBody').innerHTML = lines.map(p => `<p>${p}</p>`).join('');
            } else {
                const paragraphs = [
                    `<strong>${article.excerpt}</strong>`,
                    `L'argomento di cui parliamo oggi, all'interno della categoria <em>${article.category}</em>, rappresenta uno dei punti più caldi del momento. Le discussioni si sono accese fin dalle prime indiscrezioni e ora possiamo finalmente sviscerare i dettagli in merito a "${article.title}".`,
                    `Molti esperti del settore hanno espresso opinioni contrastanti. C'è chi ritiene che questa novità porterà una rivoluzione nel modo in cui concepiamo questo mondo, e chi invece invita alla cautela, sottolineando come ci siano ancora molte sfide da superare prima di poter trarre conclusioni affrettate. L'analisi dei trend di ricerca mostra un picco inusuale d'interesse.`,
                    `Nel corso degli ultimi giorni abbiamo raccolto decine di testimonianze e incrociato i dati a nostra disposizione. Quello che emerge è un quadro sfaccettato e incredibilmente denso: da un lato le imponenti aspettative del pubblico, dall'altro la pressione e la responsabilità di mantenere le promesse fatte. Un elemento cruciale da considerare, per i più attenti, è come il mercato generale risponderà a questa mossa.`,
                    `In conclusione, l'argomento "${article.title}" non si esaurisce qui. Continueremo a monitorare la situazione passo dopo passo e vi terremo costantemente aggiornati sulle prossime evoluzioni. Restate sintonizzati per ulteriori novità.`
                ];
                document.getElementById('articleBody').innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('');
            }
"""

js_content = re.sub(
    r'const paragraphs = \[.*?\];\s+document\.getElementById\(\'articleBody\'\)\.innerHTML = paragraphs\.map\(p => `<p>\$\{p\}</p>`\)\.join\(\'\'\);',
    reader_replacement.replace('\\', '\\\\'),
    js_content,
    flags=re.DOTALL
)
js_content = js_content.replace("\\\\", "\\")

with open('script.js', 'w', encoding='utf-8') as f:
    f.write(js_content)
    print("script.js successfully updated!")

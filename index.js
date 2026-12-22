export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    // Zentrale Kontaktdaten für Impressum, Formular & Footer
    const CONTACT = {
      name: "OSTpole IMP UG (haftungsbeschränkt)",
      ceo: "Christof Schzyrba",
      strasse: "Schmidstraße 72",
      plzStadt: "88045 Friedrichshafen",
      phone: "+49 176 66844801",
      mail: "mail@ostpole.xyz",
      register: "Amtsgericht Ulm / HRB 751954"
    };

    // Links zu deinen offiziellen PDF-Dateien auf GitHub (Raw-Links eintragen)
    const PDF_LINKS = {
      impressum: "https://github.com/OSTpole/web-ostpole-xyz/blob/e39f1bd1ca6aaae85c177de1e51da7426e6099ef/Impressum%20OSTpole%20IMP%20UG.pdf",
      datenschutz: "https://github.com/OSTpole/web-ostpole-xyz/blob/e39f1bd1ca6aaae85c177de1e51da7426e6099ef/OSTpole_IMP_Datenschutzerkl%C3%A4rung_DSGVO.pdf",
      agb: "https://github.com/OSTpole/web-ostpole-xyz/blob/e39f1bd1ca6aaae85c177de1e51da7426e6099ef/AGB%20OSTpole%20IMP%20UG%20(Vorl%C3%A4ufig).pdf"
    };

        const sharedCSS = `
      @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');

      :root {
        --ice-blue: #a5f2ff;
        --bg: #050505;
        --glass-bg: rgba(255, 255, 255, 0.025);
        --glass-border: rgba(165, 242, 255, 0.28);
        /* Dezente Lava-Farben für Bewegung, Hover & Aktiv-Zustand */
        --lava-amber: #ff9d3b;
        --lava-core: #ff5500;
        --lava-deep: #9e1b1b;
      }

      @keyframes icePulse {
        0% { box-shadow: 0 0 15px rgba(165, 242, 255, 0.25); border-color: rgba(165, 242, 255, 0.3); }
        50% { box-shadow: 0 0 38px rgba(165, 242, 255, 0.7); border-color: rgba(165, 242, 255, 0.95); }
        100% { box-shadow: 0 0 15px rgba(165, 242, 255, 0.25); border-color: rgba(165, 242, 255, 0.3); }
      }

      @keyframes textIce {
        0% { text-shadow: 0 0 10px var(--ice-blue); color: var(--ice-blue); }
        50% { text-shadow: 0 0 28px #fff; color: #fff; }
        100% { text-shadow: 0 0 10px var(--ice-blue); color: var(--ice-blue); }
      }

      @keyframes lavaGlow {
        0% {
          box-shadow: 0 0 12px rgba(255, 85, 0, 0.35), inset 0 0 8px rgba(255, 157, 59, 0.15);
          border-color: rgba(255, 157, 59, 0.65);
        }
        50% {
          box-shadow: 0 0 22px rgba(255, 85, 0, 0.55), 0 0 38px rgba(158, 27, 27, 0.3), inset 0 0 12px rgba(255, 85, 0, 0.25);
          border-color: rgba(255, 85, 0, 0.95);
        }
        100% {
          box-shadow: 0 0 12px rgba(255, 85, 0, 0.35), inset 0 0 8px rgba(255, 157, 59, 0.15);
          border-color: rgba(255, 157, 59, 0.65);
        }
      }

      @keyframes m {
        from { transform: translateZ(-1000px); opacity: 0; }
        50% { opacity: 0.8; }
        to { transform: translateZ(500px); opacity: 0; }
      }

      * { margin: 0; padding: 0; box-sizing: border-box; }
      html { scroll-behavior: smooth; }

      body {
        background: var(--bg);
        color: #e6f7fa;
        font-family: 'Orbitron', sans-serif;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        overflow-x: hidden;
        cursor: none;
      }

      /* Custom Cursor: Eisblau im Ruhezustand -> dezentes Lava-Glühen bei Bewegung/Hover */
      #cursor {
        width: 24px;
        height: 24px;
        border: 2px solid var(--ice-blue);
        border-radius: 50%;
        position: fixed;
        top: -50px;
        left: -50px;
        pointer-events: none;
        z-index: 9999;
        box-shadow: 0 0 15px var(--ice-blue);
        animation: icePulse 2.2s infinite ease-in-out;
        transition: border-color 0.4s ease, box-shadow 0.4s ease, background 0.4s ease, transform 0.2s ease-out;
      }
      #cursor.moving,
      #cursor.hover {
        border-color: rgba(255, 157, 59, 0.9);
        background: radial-gradient(circle, rgba(255, 157, 59, 0.18) 0%, rgba(255, 85, 0, 0.08) 60%, transparent 100%);
        transform: scale(1.35);
        animation: lavaGlow 1.6s infinite ease-in-out;
      }

      /* 3D Starfield Background */
      .stars {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 0;
        perspective: 1000px;
        pointer-events: none;
        overflow: hidden;
      }
      .star {
        position: absolute;
        background: #fff;
        border-radius: 50%;
        animation: m 10s infinite linear;
      }

      /* Main Layout Container */
      .container {
        position: relative;
        z-index: 2;
        width: 100%;
        max-width: 1040px;
        padding: 40px 20px;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      /* Glass Cards */
      .glass-card {
        width: 100%;
        margin: 24px 0;
        padding: 40px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        border-radius: 24px;
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        animation: icePulse 4.5s infinite ease-in-out;
      }

      .hero-frame {
        width: 100%;
        min-height: 76vh;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        padding: 4rem 2rem;
        margin-top: 20px;
        border: 2px solid var(--ice-blue);
        border-radius: 30px;
        background: rgba(255, 255, 255, 0.015);
        backdrop-filter: blur(15px);
        -webkit-backdrop-filter: blur(15px);
        animation: icePulse 3.5s infinite ease-in-out;
      }

      h1.title {
        font-size: clamp(2.4rem, 7.5vw, 5.2rem);
        font-weight: 900;
        letter-spacing: 12px;
        animation: textIce 5s infinite ease-in-out;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        flex-wrap: wrap;
      }
      .imp-suffix {
        font-size: 0.35em;
        letter-spacing: 5px;
        margin-left: 10px;
        margin-top: 8px;
        opacity: 0.85;
        color: var(--ice-blue);
        vertical-align: super;
      }
      .subtitle {
        color: var(--ice-blue);
        letter-spacing: 7px;
        opacity: 0.85;
        margin-top: 20px;
        font-size: clamp(0.75rem, 1.8vw, 1rem);
      }

      h2 {
        color: var(--ice-blue);
        text-transform: uppercase;
        letter-spacing: 4px;
        margin-bottom: 18px;
        font-size: 1.4rem;
      }
      h3 {
        color: #fff;
        letter-spacing: 2px;
        margin-bottom: 10px;
        font-size: 1.05rem;
      }
      p {
        font-family: system-ui, -apple-system, sans-serif;
        color: rgba(230, 247, 250, 0.82);
        line-height: 1.65;
        font-size: 0.95rem;
        margin-bottom: 14px;
      }
      p a {
        color: var(--ice-blue);
        text-decoration: none;
        transition: color 0.3s ease, text-shadow 0.3s ease;
      }
      p a:hover {
        color: var(--lava-amber);
        text-shadow: 0 0 12px rgba(255, 85, 0, 0.85);
      }

      /* Buttons & Navigation */
      .btn-row {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 16px;
        margin-top: 36px;
      }
      .btn {
        display: inline-block;
        padding: 14px 28px;
        border: 1px solid var(--ice-blue);
        border-radius: 12px;
        color: var(--ice-blue);
        text-decoration: none;
        font-family: 'Orbitron', sans-serif;
        font-size: 0.78rem;
        letter-spacing: 3px;
        text-transform: uppercase;
        background: rgba(165, 242, 255, 0.06);
        transition: all 0.35s ease;
        cursor: none;
      }
      .btn-solid {
        background: var(--ice-blue);
        color: #050505;
        font-weight: 700;
      }

      /* Dezentes Lava-Glühen für Buttons & aktive Menüpunkte */
      .btn:hover,
      .btn.active-lava {
        color: #ffd8b3 !important;
        border-color: rgba(255, 110, 30, 0.85) !important;
        background: rgba(158, 27, 27, 0.18) !important;
        box-shadow: 0 0 18px rgba(255, 85, 0, 0.4), inset 0 0 14px rgba(255, 157, 59, 0.2) !important;
        text-shadow: 0 0 10px rgba(255, 110, 30, 0.7);
      }

      /* Grid */
      .grid-3 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-top: 20px;
      }
      .sub-box {
        padding: 24px;
        border-radius: 16px;
        border: 1px solid rgba(165, 242, 255, 0.2);
        background: rgba(0, 0, 0, 0.4);
        transition: border-color 0.35s ease, box-shadow 0.35s ease;
      }
      .sub-box:hover {
        border-color: rgba(255, 157, 59, 0.5);
        box-shadow: 0 0 22px rgba(255, 85, 0, 0.15);
      }
      .price {
        font-size: 1.7rem;
        font-weight: 900;
        color: var(--ice-blue);
        margin: 12px 0;
        text-shadow: 0 0 12px rgba(165, 242, 255, 0.4);
      }

      /* Form */
      form { display: flex; flex-direction: column; gap: 16px; margin-top: 16px; }
      input, textarea {
        width: 100%;
        padding: 14px 16px;
        background: rgba(0, 0, 0, 0.55);
        border: 1px solid rgba(165, 242, 255, 0.3);
        border-radius: 12px;
        color: #fff;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 0.95rem;
        outline: none;
        cursor: none;
        transition: border-color 0.3s ease, box-shadow 0.3s ease;
      }
      input:focus, textarea:focus {
        border-color: var(--lava-amber);
        box-shadow: 0 0 14px rgba(255, 85, 0, 0.35);
      }

      /* Footer */
      footer {
        position: relative;
        z-index: 2;
        margin-top: auto;
        padding: 40px 20px;
        opacity: 0.75;
        font-size: 0.72rem;
        letter-spacing: 3px;
        text-align: center;
      }
      footer a {
        color: var(--ice-blue);
        text-decoration: none;
        margin: 0 8px;
        transition: color 0.3s ease, text-shadow 0.3s ease;
      }
      footer a:hover,
      footer a.active-lava {
        color: var(--lava-amber) !important;
        text-shadow: 0 0 12px rgba(255, 85, 0, 0.85) !important;
      }

      @media (max-width: 768px) {
        body, .btn, input, textarea, a, button { cursor: auto; }
        #cursor { display: none; }
        .hero-frame { padding: 3rem 1.2rem; }
        .glass-card { padding: 26px 20px; }
      }
    `;

    const cursorAndStarsJS = `
      <div id="cursor"></div>
      <div class="stars" id="s"></div>
      <script>
        const c = document.getElementById('cursor');
        let moveTimer;

        // Maus bewegt sich -> dezentes Lava-Glühen; nach 500ms Stillstand -> zurück auf Eisblau
        document.addEventListener('mousemove', e => {
          c.style.left = (e.clientX - 12) + 'px';
          c.style.top = (e.clientY - 12) + 'px';
          c.classList.add('moving');
          clearTimeout(moveTimer);
          moveTimer = setTimeout(() => {
            c.classList.remove('moving');
          }, 500);
        });

        // Hover über interaktive Elemente -> Lava-Cursor
        document.querySelectorAll('a, button, input, textarea').forEach(el => {
          el.addEventListener('mouseenter', () => c.classList.add('hover'));
          el.addEventListener('mouseleave', () => c.classList.remove('hover'));
        });

        // Klick auf Menüpunkt / Button -> dauerhaft im Lava-Look markieren
        document.querySelectorAll('.btn, footer a').forEach(item => {
          item.addEventListener('click', function () {
            document.querySelectorAll('.btn, footer a').forEach(el => el.classList.remove('active-lava'));
            this.classList.add('active-lava');
          });
        });

        // 3D-Sternenfeld
        const f = document.getElementById('s');
        for (let i = 0; i < 150; i++) {
          const s = document.createElement('div');
          s.className = 'star';
          s.style.left = Math.random() * 100 + '%';
          s.style.top = Math.random() * 100 + '%';
          const z = (Math.random() * 2 + 1) + 'px';
          s.style.width = z;
          s.style.height = z;
          s.style.animationDelay = (Math.random() * 10) + 's';
          f.appendChild(s);
        }
      </script>
    `;

    const footerHTML = `
      <footer>
        <a href="/" class="${pathname === '/' ? 'active-lava' : ''}">HOME</a> |
        <a href="https://422cc.online" target="_blank" rel="noopener noreferrer">422CC.ONLINE ↗</a> |
        <a href="/impressum" class="${pathname === '/impressum' ? 'active-lava' : ''}">IMPRESSUM</a> |
        <a href="/datenschutz" class="${pathname === '/datenschutz' ? 'active-lava' : ''}">DATENSCHUTZ</a> |
        <a href="/agb" class="${pathname === '/agb' ? 'active-lava' : ''}">AGB</a>
        <br><br>
        OSTpole IMP // STRATEGIC PROTOCOL // EST. 2004
      </footer>
    `;

    const renderPage = (title, content) =>
      new Response(
        `<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${title}</title><style>${sharedCSS}</style></head><body>${cursorAndStarsJS}<div class="container">${content}</div>${footerHTML}</body></html>`,
        { headers: { "Content-Type": "text/html; charset=utf-8" } }
      );

    // Route: /impressum (HTML + PDF-Download)
    if (pathname === "/impressum") {
      return renderPage("Impressum | OSTpole IMP", `
        <div class="glass-card">
          <h2>Impressum</h2>
          <p><strong>${CONTACT.name}</strong><br>Geschäftsführer: ${CONTACT.ceo}<br>${CONTACT.strasse}<br>${CONTACT.plzStadt}</p>
          <p>Tel: ${CONTACT.phone}<br>E-Mail: <a href="mailto:${CONTACT.mail}">${CONTACT.mail}</a></p>
          <p>Registereintrag: ${CONTACT.register}</p>
          <div class="btn-row" style="justify-content:flex-start;">
            <a href="${PDF_LINKS.impressum}" target="_blank" rel="noopener noreferrer" class="btn btn-solid">📄 Als PDF öffnen</a>
            <a href="/" class="btn">← Zur Startseite</a>
          </div>
        </div>
      `);
    }

    // Route: /datenschutz
    if (pathname === "/datenschutz") {
      return renderPage("Datenschutz | OSTpole IMP", `
        <div class="glass-card">
          <h2>Datenschutz</h2>
          <p><strong>Kein Tracking. Keine Cookies. Pure Souveränität.</strong></p>
          <p>Diese Website wird über Cloudflare ausgeliefert und verarbeitet lediglich technisch notwendige Verbindungsdaten zur sicheren Bereitstellung. Anfragen per E-Mail oder Kontaktformular werden ausschließlich zur Bearbeitung Ihres Anliegens verwendet.</p>
          <div class="btn-row" style="justify-content:flex-start;">
            <a href="/" class="btn">← Zur Startseite</a>
          </div>
        </div>
      `);
    }

    // Route: /agb (HTML + PDF-Download)
    if (pathname === "/agb") {
      return renderPage("AGB | OSTpole IMP", `
        <div class="glass-card">
          <h2>Allgemeine Geschäftsbedingungen</h2>
          <p>Es gelten die Bedingungen für B2B-Pilotprojekte, Smart-Building-SaaS und Beratungsleistungen der OSTpole IMP UG (haftungsbeschränkt), Friedrichshafen.</p>
          <p>Alle Preisangaben verstehen sich netto zzgl. gesetzlicher Umsatzsteuer. Gerichtsstand ist, soweit gesetzlich zulässig, Friedrichshafen.</p>
          <div class="btn-row" style="justify-content:flex-start;">
            <a href="${PDF_LINKS.agb}" target="_blank" rel="noopener noreferrer" class="btn btn-solid">📄 Vollständige AGB (PDF)</a>
            <a href="/" class="btn">← Zur Startseite</a>
          </div>
        </div>
      `);
    }

    // Route: / (Hauptseite / Landingpage)
    return renderPage("OSTpole IMP | Strategic Gnosis & Smart Buildings", `
      <main class="hero-frame">
        <h1 class="title">OSTpole<span class="imp-suffix">IMP</span></h1>
        <p class="subtitle">STRATEGIC GNOSIS // EST. 2004</p>
        <p style="max-width: 650px; margin-top: 24px; color: rgba(230,247,250,0.85);">
          Kamerafreie Raumsensorik (WLAN-Sensing / CSI) für Smart Buildings &amp; Kommunen. 100&nbsp;% DSGVO-konform, fehlalarmfrei nach DIN VDE 0833-2.
        </p>
        <div class="btn-row">
          <a href="#technologie" class="btn btn-solid">Technologie</a>
          <a href="#modell" class="btn">Pilot &amp; SaaS</a>
          <a href="https://422cc.online" target="_blank" rel="noopener noreferrer" class="btn">422CC Portal ↗</a>
          <a href="#kontakt" class="btn">Kontakt</a>
        </div>
      </main>

      <section id="technologie" class="glass-card">
        <h2>Infrastruktur statt Überwachung</h2>
        <div class="grid-3">
          <div class="sub-box">
            <h3>01 // WLAN-Sensing</h3>
            <p>Channel State Information (CSI) erkennt Präsenz und Aktivität physikalisch – völlig ohne Kameras oder Bilddaten.</p>
          </div>
          <div class="sub-box">
            <h3>02 // DIN VDE 0833-2</h3>
            <p>Präzise Plausibilisierung von Alarmmeldungen zur nachhaltigen Vermeidung von Fehlalarmen.</p>
          </div>
          <div class="sub-box">
            <h3>03 // DSGVO Sovereign</h3>
            <p>Keine Gesichter, kein Ton, kein Video. Ideal für Kommunen, Verwaltungen und sensible Liegenschaften.</p>
          </div>
        </div>
      </section>

      <section id="modell" class="glass-card">
        <h2>Pilot &amp; SaaS Framework</h2>
        <div class="grid-3">
          <div class="sub-box">
            <h3>Kommunaler Pilot</h3>
            <div class="price">1.950 €</div>
            <p>Festpreis für Einrichtung, Testbetrieb in einer Pilotzone und Ergebnisbericht für Entscheider.</p>
          </div>
          <div class="sub-box">
            <h3>Smart Building SaaS</h3>
            <div class="price">0,10 € / m²</div>
            <p>Monatlich pro m² Nutzfläche. Planbare Betriebskosten für Portfolios mit regionaler B2B-Betreuung.</p>
          </div>
          <div class="sub-box">
            <h3>Technologiepartner</h3>
            <div class="price" style="font-size:1.3rem;">beQ AG (LI)</div>
            <p>Plattform- &amp; Technologieinhaber. Klare Trennung von Entwicklung und regionaler Exekutive (Friedrichshafen).</p>
          </div>
        </div>
      </section>

      <section id="kontakt" class="glass-card">
        <h2>Direkter Draht</h2>
        <p>Starten Sie Ihr erstes Pilotprojekt oder nehmen Sie Kontakt zur Exekutive in Friedrichshafen auf.</p>
        <form action="mailto:${CONTACT.mail}" method="POST" enctype="text/plain">
          <input type="text" name="Name" placeholder="Name / Organisation" required>
          <input type="email" name="E-Mail" placeholder="E-Mail-Adresse" required>
          <textarea name="Nachricht" rows="4" placeholder="Kurze Beschreibung Ihrer Liegenschaft oder Anfrage..." required></textarea>
          <button type="submit" class="btn btn-solid" style="width:100%;">Anfrage an ${CONTACT.mail} senden</button>
        </form>
      </section>
    `);
  }
};
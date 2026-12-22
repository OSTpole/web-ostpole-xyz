export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    // Zentrale Kontaktdaten für Impressum, Formular & Footer
    const CONTACT = {
      name: "OSTpole IMP UG (haftungsbeschränkt)",
      ceo: "Christof Schzyrba",
      strasse: "Schmidstraße 72",
      plzStadt: "88045 Friedrichshafen",
      phone: "+49 176 66844881",
      mail: "mail@ostpole.xyz",
      register: "Amtsgericht Ulm / HRB 751954"
    };

    // Links zu deinen offiziellen PDF-Dateien auf GitHub (Raw-Links eintragen)
    const PDF_LINKS = {
      impressum: "https://github.com/OSTpole/web-ostpole-xyz/raw/main/OSTpole_IMP_ressum_HRB_2026.pdf",
      datenschutz: "https://github.com/OSTpole/web-ostpole-xyz/raw/main/OSTpole_IMP_Datenschutzerklärung_2026.pdf",
      agb: "https://github.com/OSTpole/web-ostpole-xyz/raw/main/AGB%20OSTpole%20IMP%20UG.pdf"
    };

    // Dezente Links für beQ (Messenger, Netzwerk & Investment-Anfrage)
    const BEQ_LINKS = {
      messenger: "https://beq.ag",       // Hier deinen direkten beQ-Messenger-Link eintragen
      investment: "#kontakt"             // Oder direkter Link zu deinem Investment-Briefing
    };

    const sharedCSS = `
      @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');
      :root {
        --ice-blue: #a5f2ff;
        --bg: #050505;
        --glass-bg: rgba(255, 255, 255, 0.025);
        --glass-border: rgba(165, 242, 255, 0.25);
        --lava-amber: #ff9d3b;
        --lava-core: #ff5500;
        --lava-deep: #9e1b1b;
      }

      @keyframes icePulse {
        0% { box-shadow: 0 0 15px rgba(165, 242, 255, 0.25); border-color: rgba(165, 242, 255, 0.3); }
        50% { box-shadow: 0 0 36px rgba(165, 242, 255, 0.65); border-color: rgba(165, 242, 255, 0.9); }
        100% { box-shadow: 0 0 15px rgba(165, 242, 255, 0.25); border-color: rgba(165, 242, 255, 0.3); }
      }
      @keyframes textIce {
        0% { text-shadow: 0 0 10px var(--ice-blue); color: var(--ice-blue); }
        50% { text-shadow: 0 0 26px #fff; color: #fff; }
        100% { text-shadow: 0 0 10px var(--ice-blue); color: var(--ice-blue); }
      }
      @keyframes lavaGlow {
        0%, 100% { box-shadow: 0 0 14px rgba(255, 85, 0, 0.45), inset 0 0 8px rgba(255, 157, 59, 0.25); }
        50% { box-shadow: 0 0 26px rgba(255, 157, 59, 0.65), inset 0 0 12px rgba(158, 27, 27, 0.35); }
      }
      @keyframes m {
        from { transform: translateZ(-1000px); opacity: 0; }
        50% { opacity: 0.7; }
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

      /* Custom Cursor: Eisblau -> Lava */
      #cursor {
        width: 24px;
        height: 24px;
        border: 2px solid var(--ice-blue);
        border-radius: 50%;
        position: fixed;
        top: -50px;
        left: -50px;
        pointer-events: none;
        z-index: 99999;
        box-shadow: 0 0 15px var(--ice-blue);
        animation: icePulse 2.2s infinite ease-in-out;
        transition: border-color 0.35s ease, box-shadow 0.35s ease, background 0.35s ease, transform 0.18s ease-out;
      }
      #cursor.moving, #cursor.hover {
        border-color: rgba(255, 157, 59, 0.9);
        background: radial-gradient(circle, rgba(255, 157, 59, 0.18) 0%, rgba(255, 85, 0, 0.08) 60%, transparent 100%);
        transform: scale(1.35);
        animation: lavaGlow 1.6s infinite ease-in-out;
      }

      /* 3D Starfield */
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

      /* Obere Eisblau-Live-Leiste (Aktuelle Projekte, Aktionen & News) */
      .top-bar {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 100;
        background: rgba(5, 5, 5, 0.88);
        border-bottom: 1px solid rgba(165, 242, 255, 0.28);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        padding: 12px 24px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .top-brand {
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 900;
        font-size: 0.95rem;
        letter-spacing: 3px;
        color: #fff;
        text-decoration: none;
      }
      .top-brand span { color: var(--ice-blue); }
      .live-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--ice-blue);
        box-shadow: 0 0 10px var(--ice-blue);
      }
      .top-links {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
      }
      .top-pill {
        padding: 7px 14px;
        border-radius: 999px;
        border: 1px solid rgba(165, 242, 255, 0.35);
        background: rgba(165, 242, 255, 0.06);
        color: var(--ice-blue);
        font-size: 0.65rem;
        letter-spacing: 2px;
        text-transform: uppercase;
        text-decoration: none;
        transition: all 0.3s ease;
        cursor: none;
      }
      .top-pill:hover, .top-pill.active-lava {
        color: #ffd8b3;
        border-color: rgba(255, 110, 30, 0.85);
        background: rgba(158, 27, 27, 0.2);
        box-shadow: 0 0 14px rgba(255, 85, 0, 0.4);
      }

      /* Main Container */
      .container {
        position: relative;
        z-index: 2;
        width: 100%;
        max-width: 1120px;
        padding: 96px 20px 40px 20px;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      /* Hero Frame */
      .hero-frame {
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        padding: 3.5rem 2rem;
        margin-bottom: 24px;
        border: 1.5px solid var(--ice-blue);
        border-radius: 28px;
        background: rgba(255, 255, 255, 0.015);
        backdrop-filter: blur(15px);
        -webkit-backdrop-filter: blur(15px);
        animation: icePulse 4s infinite ease-in-out;
      }
      h1.title {
        font-size: clamp(2.2rem, 7vw, 4.8rem);
        font-weight: 900;
        letter-spacing: 10px;
        animation: textIce 5s infinite ease-in-out;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        flex-wrap: wrap;
      }
      .imp-suffix {
        font-size: 0.35em;
        letter-spacing: 4px;
        margin-left: 8px;
        margin-top: 8px;
        opacity: 0.85;
        color: var(--ice-blue);
      }
      .subtitle {
        color: var(--ice-blue);
        letter-spacing: 6px;
        opacity: 0.85;
        margin-top: 14px;
        font-size: clamp(0.7rem, 1.5vw, 0.9rem);
      }

      /* 6-Fenster Farbcodiertes Hauptmenü */
      .pillar-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
        gap: 22px;
        width: 100%;
        margin: 16px 0 36px 0;
      }
      .pillar-card {
        --c-neon: #a5f2ff;
        --c-bg: rgba(165, 242, 255, 0.05);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 30px 26px;
        min-height: 225px;
        border-radius: 22px;
        text-decoration: none;
        text-align: left;
        background: var(--c-bg);
        border: 1.5px solid color-mix(in srgb, var(--c-neon) 50%, transparent);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        box-shadow: 0 0 18px color-mix(in srgb, var(--c-neon) 20%, transparent),
                    inset 0 0 12px color-mix(in srgb, var(--c-neon) 6%, transparent);
        transition: all 0.32s ease;
        cursor: none;
      }
      .pillar-card:hover {
        transform: translateY(-4px);
        border-color: var(--c-neon);
        box-shadow: 0 0 34px color-mix(in srgb, var(--c-neon) 65%, transparent),
                    inset 0 0 22px color-mix(in srgb, var(--c-neon) 18%, transparent);
      }
      .pillar-tag {
        font-size: 0.65rem;
        letter-spacing: 3px;
        color: var(--c-neon);
        text-transform: uppercase;
        margin-bottom: 10px;
        text-shadow: 0 0 10px color-mix(in srgb, var(--c-neon) 70%, transparent);
      }
      .pillar-title {
        font-size: 1.25rem;
        font-weight: 900;
        letter-spacing: 2px;
        color: #fff;
        margin-bottom: 12px;
        text-shadow: 0 0 14px color-mix(in srgb, var(--c-neon) 60%, transparent);
      }
      .pillar-desc {
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 0.9rem;
        line-height: 1.55;
        color: rgba(241, 245, 249, 0.88);
        margin-bottom: 18px;
      }
      .pillar-link {
        font-size: 0.7rem;
        letter-spacing: 3px;
        color: var(--c-neon);
        text-transform: uppercase;
        font-weight: 700;
      }

      /* Die 6 gewünschten Farben */
      .p-red    { --c-neon: #ff3b3b; --c-bg: rgba(255, 59, 59, 0.07); }    /* 01 Rot / Tech & Sensing */
      .p-purple { --c-neon: #a855f7; --c-bg: rgba(168, 85, 247, 0.07); }   /* 02 Lila / Web3 & 3Galaxy */
      .p-green  { --c-neon: #84ff00; --c-bg: rgba(132, 255, 0, 0.06); }    /* 03 Grün / 422CC */
      .p-yellow { --c-neon: #facc15; --c-bg: rgba(250, 204, 21, 0.06); }   /* 04 Gelb / Commerce & Deals */
      .p-baby   { --c-neon: #7dd3fc; --c-bg: rgba(125, 211, 252, 0.07); }  /* 05 Babyblau / Media & Studio */
      .p-white  { --c-neon: #f1f5f9; --c-bg: rgba(241, 245, 249, 0.08); }  /* 06 Milchiges Weiß / Vision & Module */

      /* Pop-up Modal für die 6 Themenfenster */
      .modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9000;
        background: rgba(2, 6, 15, 0.82);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      .modal-backdrop.open { display: flex; }
      .modal-box {
        --m-neon: #a5f2ff;
        width: 100%;
        max-width: 620px;
        background: rgba(10, 12, 18, 0.96);
        border: 1.5px solid var(--m-neon);
        border-radius: 26px;
        padding: 36px 30px;
        box-shadow: 0 0 42px color-mix(in srgb, var(--m-neon) 35%, transparent);
        position: relative;
      }
      .modal-close {
        position: absolute;
        top: 18px;
        right: 22px;
        background: transparent;
        border: none;
        color: #fff;
        font-size: 1.8rem;
        line-height: 1;
        cursor: none;
        opacity: 0.7;
        transition: opacity 0.2s ease;
      }
      .modal-close:hover { opacity: 1; color: var(--m-neon); }
      .modal-tag {
        font-size: 0.68rem;
        letter-spacing: 3px;
        color: var(--m-neon);
        text-transform: uppercase;
        margin-bottom: 8px;
      }
      .modal-title {
        font-size: 1.55rem;
        font-weight: 900;
        color: #fff;
        letter-spacing: 2px;
        margin-bottom: 14px;
      }
      .modal-body {
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 0.95rem;
        line-height: 1.65;
        color: rgba(230, 247, 250, 0.88);
        margin-bottom: 18px;
      }
      .modal-list {
        list-style: none;
        margin-bottom: 24px;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 0.9rem;
        color: rgba(241, 245, 249, 0.85);
      }
      .modal-list li {
        padding: 7px 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      }
      .modal-list li::before {
        content: "▸ ";
        color: var(--m-neon);
        font-weight: bold;
      }
      .modal-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      .modal-btn {
        display: inline-block;
        padding: 12px 22px;
        border-radius: 12px;
        background: var(--m-neon);
        color: #050505;
        font-family: 'Orbitron', sans-serif;
        font-size: 0.72rem;
        font-weight: 900;
        letter-spacing: 2px;
        text-transform: uppercase;
        text-decoration: none;
        cursor: none;
      }
      .modal-btn-outline {
        display: inline-block;
        padding: 12px 22px;
        border-radius: 12px;
        border: 1px solid var(--m-neon);
        color: var(--m-neon);
        background: transparent;
        font-family: 'Orbitron', sans-serif;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 2px;
        text-transform: uppercase;
        text-decoration: none;
        cursor: none;
      }

      /* Glass Cards (Kontakt & Unterseiten) */
      .glass-card {
        width: 100%;
        margin: 18px 0;
        padding: 36px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        border-radius: 24px;
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        animation: icePulse 4.5s infinite ease-in-out;
      }
      h2 {
        color: var(--ice-blue);
        text-transform: uppercase;
        letter-spacing: 4px;
        margin-bottom: 16px;
        font-size: 1.35rem;
      }
      p {
        font-family: system-ui, -apple-system, sans-serif;
        color: rgba(230, 247, 250, 0.84);
        line-height: 1.65;
        font-size: 0.95rem;
        margin-bottom: 14px;
      }
      p a { color: var(--ice-blue); text-decoration: none; }
      p a:hover { color: var(--lava-amber); text-shadow: 0 0 12px rgba(255, 85, 0, 0.85); }

      /* Dezente beQ-Infozeile */
      .subtle-note {
        width: 100%;
        padding: 18px 24px;
        margin: 6px 0 24px 0;
        border-radius: 16px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        background: rgba(255, 255, 255, 0.02);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 0.86rem;
        color: rgba(230, 247, 250, 0.72);
      }
      .subtle-links {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
        font-family: 'Orbitron', sans-serif;
        font-size: 0.68rem;
        letter-spacing: 2px;
      }
      .subtle-links a {
        color: rgba(230, 247, 250, 0.8);
        text-decoration: none;
        border-bottom: 1px solid rgba(165, 242, 255, 0.35);
        padding-bottom: 2px;
        transition: color 0.25s ease, border-color 0.25s ease;
      }
      .subtle-links a:hover {
        color: var(--ice-blue);
        border-color: var(--ice-blue);
      }

      /* Buttons & Forms */
      .btn-row { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 24px; }
      .btn {
        display: inline-block;
        padding: 13px 26px;
        border: 1px solid var(--ice-blue);
        border-radius: 12px;
        color: var(--ice-blue);
        text-decoration: none;
        font-family: 'Orbitron', sans-serif;
        font-size: 0.75rem;
        letter-spacing: 2.5px;
        text-transform: uppercase;
        background: rgba(165, 242, 255, 0.06);
        transition: all 0.3s ease;
        cursor: none;
      }
      .btn-solid { background: var(--ice-blue); color: #050505; font-weight: 700; }
      .btn:hover, .btn.active-lava {
        color: #ffd8b3 !important;
        border-color: rgba(255, 110, 30, 0.85) !important;
        background: rgba(158, 27, 27, 0.18) !important;
        box-shadow: 0 0 18px rgba(255, 85, 0, 0.4), inset 0 0 14px rgba(255, 157, 59, 0.2) !important;
      }

      form { display: flex; flex-direction: column; gap: 14px; margin-top: 14px; }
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
        opacity: 0.78;
        font-size: 0.7rem;
        letter-spacing: 3px;
        text-align: center;
      }
      footer a {
        color: var(--ice-blue);
        text-decoration: none;
        margin: 0 8px;
        transition: color 0.3s ease;
      }
      footer a:hover, footer a.active-lava {
        color: var(--lava-amber) !important;
        text-shadow: 0 0 12px rgba(255, 85, 0, 0.85) !important;
      }

      @media (max-width: 768px) {
        body, .btn, .top-pill, .pillar-card, .modal-close, .modal-btn, .modal-btn-outline, input, textarea, a, button { cursor: auto; }
        #cursor { display: none; }
        .top-bar { justify-content: center; text-align: center; }
        .container { padding-top: 130px; }
        .hero-frame { padding: 2.5rem 1.2rem; }
        .glass-card { padding: 24px 18px; }
      }
    `;

    const interactiveJS = `
      <div id="cursor"></div>
      <div class="stars" id="s"></div>
      <script>
        // Cursor: Eisblau -> Lava
        const c = document.getElementById('cursor');
        let moveTimer;
        document.addEventListener('mousemove', e => {
          c.style.left = (e.clientX - 12) + 'px';
          c.style.top = (e.clientY - 12) + 'px';
          c.classList.add('moving');
          clearTimeout(moveTimer);
          moveTimer = setTimeout(() => c.classList.remove('moving'), 500);
        });
        document.addEventListener('mouseover', e => {
          if (e.target.closest('a, button, input, textarea, .pillar-card')) c.classList.add('hover');
        });
        document.addEventListener('mouseout', e => {
          if (e.target.closest('a, button, input, textarea, .pillar-card')) c.classList.remove('hover');
        });

        // 3D Sternenfeld
        const f = document.getElementById('s');
        for (let i = 0; i < 140; i++) {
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

        // Pop-up Inhalte für die 6 Themenfenster
        const PILLAR_DATA = {
          tech: {
            color: '#ff3b3b',
            tag: '01 // BUSINESS & INFRASTRUKTUR',
            title: 'TECH & SENSING',
            body: 'Kamerafreie Raumsensorik auf Basis von WLAN-Sensing (CSI) für Smart Buildings, Kommunen und gewerbliche Liegenschaften – 100 % DSGVO-konform und ohne Bildaufzeichnung.',
            items: [
              'WLAN-CSI Präsenz- & Bewegungserkennung (DIN VDE 0833-2 ready)',
              'Kommunales Pilotprojekt (1.950 €) & SaaS-Modell (0,10 € / m²)',
              'Geschäftlicher Hinweis: Direkter Zugang zum beQ Messenger & Netzwerk',
              'Einladung zum Investment & vertrauliche Unterlagen auf Anfrage'
            ],
            ctaText: 'beQ Messenger öffnen ↗',
            ctaHref: '${BEQ_LINKS.messenger}',
            ctaExt: true,
            secText: 'Investment-Anfrage',
            secHref: '#kontakt'
          },
          web3: {
            color: '#a855f7',
            tag: '02 // BLOCKCHAIN & DAO',
            title: 'WEB3 & 3GALAXY',
            body: 'Unsere Web3- und Tokenisierungs-Projekte verbinden physische Produkte mit digitaler Nachweisbarkeit, Sammlerstücken und Gemeinschaftsstrukturen.',
            items: [
              'Drei Galaxien (3Galaxy) Blockchain-Ökosystem',
              'Bitcoin Sneaker (CR1) – Phygital-Konzepte & Authentizität',
              'NFT-Zertifizierungen & digitale Mitgliedschafts-Strukturen',
              'Vorbereitung für dezentrale Governance & Community-Zugänge'
            ],
            ctaText: 'Kontakt aufnehmen',
            ctaHref: '#kontakt',
            ctaExt: false,
            secText: 'Schließen',
            secHref: null
          },
          cc422: {
            color: '#84ff00',
            tag: '03 // COMMUNITY & EVIDENZ',
            title: '422CC.ONLINE',
            body: 'Das eigenständige Portal für geprüfte Qualität, Transparenz und strukturierte Evidenz-Abläufe auf Basis des CORTEX 422 EVI-001 Standards.',
            items: [
              'Mitgliedschaftsstufen: Ghost, Gamma, Beta & Alpha',
              'Evidenz-Gates (G1 bis G5) & geschlossenes Prüfnetzwerk',
              'Anonyme Vorab-Orientierung mit Mia & Kai',
              'Direkte Weiterleitung auf das Live-Portal 422cc.online'
            ],
            ctaText: '422cc.online öffnen ↗',
            ctaHref: 'https://422cc.online',
            ctaExt: true,
            secText: 'Schließen',
            secHref: null
          },
          commerce: {
            color: '#facc15',
            tag: '04 // PLATTFORMEN & VERTRIEB',
            title: 'COMMERCE & DEALS',
            body: 'E-Commerce-Strukturen, digitale Angebotsplattformen und schnelle B2B-Vermarktung für Produkte, Kooperationen und limitierte Launches.',
            items: [
              'King of Deal – Angebots- & Vertriebsplattform',
              'E-Commerce-Aufbau & Landingpage-Funnels',
              'Direkte Pilot- und Einstiegspakete für Geschäftskunden',
              'Vermarktung regionaler & digitaler Produkte'
            ],
            ctaText: 'Projekt besprechen',
            ctaHref: '#kontakt',
            ctaExt: false,
            secText: 'Schließen',
            secHref: null
          },
          media: {
            color: '#7dd3fc',
            tag: '05 // DESIGN, WEB & KULTUR',
            title: 'MEDIA & STUDIO',
            body: 'Visuelle Identität, Webdesign und Storytelling – von der ersten Skizze bis zur fertig ausgelieferten Webseite oder Social-Media-Kampagne.',
            items: [
              'Mediengestaltung, Grafikdesign & modernes Webdesign',
              'Social-Media-Projekte, Content-Produktion & Launches',
              'Film- & Story-Formate (Sovereign Saga seit 2004)',
              'Digitale Avatare & Kultur-Projekte'
            ],
            ctaText: 'Anfrage senden',
            ctaHref: '#kontakt',
            ctaExt: false,
            secText: 'Schließen',
            secHref: null
          },
          vision: {
            color: '#f1f5f9',
            tag: '06 // KI & SYSTEME',
            title: 'VISION & MODULE',
            body: 'Alle im Hintergrund entwickelten Module, Kalkulatoren und KI-gestützten Workflows – gebündelt auf 22 Jahren unternehmerischer Erfahrung seit 2004.',
            items: [
              'KI-Unterstützung & automatisierte Arbeitsabläufe',
              'OSTpole Kalkulatoren, Readiness-Checks & Dashboards',
              'Unternehmensgeschichte & Strategie seit 2004',
              'Direkter Draht für Geschäfts- & Projektanfragen'
            ],
            ctaText: 'Direkter Kontakt',
            ctaHref: '#kontakt',
            ctaExt: false,
            secText: 'Schließen',
            secHref: null
          }
        };

        function openPillar(key) {
          const d = PILLAR_DATA[key];
          if (!d) return;
          const modal = document.getElementById('pillar-modal');
          const box = document.getElementById('pillar-modal-box');
          box.style.setProperty('--m-neon', d.color);
          document.getElementById('m-tag').textContent = d.tag;
          document.getElementById('m-title').textContent = d.title;
          document.getElementById('m-body').textContent = d.body;
          document.getElementById('m-list').innerHTML = d.items.map(i => '<li>' + i + '</li>').join('');

          const cta = document.getElementById('m-cta');
          cta.textContent = d.ctaText;
          cta.href = d.ctaHref;
          if (d.ctaExt) { cta.target = '_blank'; cta.rel = 'noopener noreferrer'; }
          else { cta.removeAttribute('target'); cta.removeAttribute('rel'); }

          const sec = document.getElementById('m-sec');
          sec.textContent = d.secText;
          if (d.secHref) {
            sec.href = d.secHref;
            sec.onclick = () => closePillar();
          } else {
            sec.href = '#';
            sec.onclick = (e) => { e.preventDefault(); closePillar(); };
          }
          cta.onclick = () => { if (!d.ctaExt) closePillar(); };

          modal.classList.add('open');
        }

        function closePillar() {
          document.getElementById('pillar-modal').classList.remove('open');
        }

        document.addEventListener('keydown', e => {
          if (e.key === 'Escape') closePillar();
        });
      </script>
    `;

    const topBarHTML = `
      <header class="top-bar">
        <a href="/" class="top-brand"><span class="live-dot"></span> OSTpole <span>IMP</span></a>
        <nav class="top-links" aria-label="Aktuelle Projekte & News">
          <a href="#themen" class="top-pill">Live: 6 Themen-Module</a>
          <a href="https://422cc.online" target="_blank" rel="noopener noreferrer" class="top-pill">422CC Portal ↗</a>
          <a href="#kontakt" class="top-pill">Aktion: Pilot &amp; Kontakt</a>
        </nav>
      </header>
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
        `<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${title}</title><style>${sharedCSS}</style></head><body>${topBarHTML}${interactiveJS}<div class="container">${content}</div>${footerHTML}</body></html>`,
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
          <div class="btn-row">
            <a href="${PDF_LINKS.impressum}" target="_blank" rel="noopener noreferrer" class="btn btn-solid">📄 Als PDF öffnen</a>
            <a href="/" class="btn">← Zur Startseite</a>
          </div>
        </div>
      `);
    }

    // Route: /datenschutz (HTML + PDF-Download)
    if (pathname === "/datenschutz") {
      return renderPage("Datenschutz | OSTpole IMP", `
        <div class="glass-card">
          <h2>Datenschutz</h2>
          <p><strong>Kein Tracking. Keine Cookies. Pure Souveränität.</strong></p>
          <p>Diese Website wird über Cloudflare ausgeliefert und verarbeitet lediglich technisch notwendige Verbindungsdaten zur sicheren Bereitstellung. Anfragen per E-Mail oder Kontaktformular werden ausschließlich zur Bearbeitung Ihres Anliegens verwendet.</p>
          <div class="btn-row">
            <a href="${PDF_LINKS.datenschutz}" target="_blank" rel="noopener noreferrer" class="btn btn-solid">📄 Datenschutzerklärung (PDF)</a>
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
          <div class="btn-row">
            <a href="${PDF_LINKS.agb}" target="_blank" rel="noopener noreferrer" class="btn btn-solid">📄 Vollständige AGB (PDF)</a>
            <a href="/" class="btn">← Zur Startseite</a>
          </div>
        </div>
      `);
    }

    // Route: / (Hauptseite / Landingpage)
    return renderPage("OSTpole IMP | Strategic Gnosis & Ökosystem", `
      <main class="hero-frame">
        <h1 class="title">OSTpole<span class="imp-suffix">IMP</span></h1>
        <p class="subtitle">STRATEGIC GNOSIS // EST. 2004</p>
        <p style="max-width: 680px; margin-top: 20px; color: rgba(230,247,250,0.85);">
          Wählen Sie einen der sechs farbcodierten Bereiche – von kamerafreier Raumsensorik über Web3 &amp; 3Galaxy bis hin zu 422CC, E-Commerce, Mediengestaltung und KI-Modulen.
        </p>
      </main>

      <!-- 6-Fenster Farbcodiertes Hauptmenü (Rot, Lila, Grün, Gelb, Babyblau, Weiß) -->
      <section id="themen" class="pillar-grid" aria-label="Hauptbereiche">

        <button type="button" class="pillar-card p-red" onclick="openPillar('tech')">
          <div>
            <div class="pillar-tag">01 // BUSINESS &amp; INFRASTRUKTUR</div>
            <div class="pillar-title">TECH &amp; SENSING</div>
            <div class="pillar-desc">
              Kamerafreie Raumsensorik (WLAN-CSI), Smart Buildings, geschäftlicher Zugang zum beQ Messenger &amp; Einladung zum Investment.
            </div>
          </div>
          <div class="pillar-link">Info &amp; Links öffnen →</div>
        </button>

        <button type="button" class="pillar-card p-purple" onclick="openPillar('web3')">
          <div>
            <div class="pillar-tag">02 // BLOCKCHAIN &amp; DAO</div>
            <div class="pillar-title">WEB3 &amp; 3GALAXY</div>
            <div class="pillar-desc">
              Drei Galaxien (3Galaxy), Bitcoin Sneaker (CR1), NFT-Assets und digitale Zertifizierung.
            </div>
          </div>
          <div class="pillar-link">Details öffnen →</div>
        </button>

        <button type="button" class="pillar-card p-green" onclick="openPillar('cc422')">
          <div>
            <div class="pillar-tag">03 // COMMUNITY &amp; EVIDENZ</div>
            <div class="pillar-title">422CC.ONLINE</div>
            <div class="pillar-desc">
              Das Portal für CORTEX 422 EVI-001, Qualitäts-Standards, Mitgliedschaften und Prüfnetzwerk.
            </div>
          </div>
          <div class="pillar-link">Portal-Vorschau öffnen ↗</div>
        </button>

        <button type="button" class="pillar-card p-yellow" onclick="openPillar('commerce')">
          <div>
            <div class="pillar-tag">04 // PLATTFORMEN &amp; VERTRIEB</div>
            <div class="pillar-title">COMMERCE &amp; DEALS</div>
            <div class="pillar-desc">
              King of Deal, E-Commerce-Strukturen, B2B-Vermarktung und direkte Angebots- &amp; Pilotpakete.
            </div>
          </div>
          <div class="pillar-link">Details öffnen →</div>
        </button>

        <button type="button" class="pillar-card p-baby" onclick="openPillar('media')">
          <div>
            <div class="pillar-tag">05 // DESIGN, WEB &amp; KULTUR</div>
            <div class="pillar-title">MEDIA &amp; STUDIO</div>
            <div class="pillar-desc">
              Mediengestaltung, Grafik- &amp; Webdesign, Social Media, Filmreihe (Sovereign Saga) &amp; digitale Avatare.
            </div>
          </div>
          <div class="pillar-link">Details öffnen →</div>
        </button>

        <button type="button" class="pillar-card p-white" onclick="openPillar('vision')">
          <div>
            <div class="pillar-tag">06 // KI &amp; SYSTEME</div>
            <div class="pillar-title">VISION &amp; MODULE</div>
            <div class="pillar-desc">
              KI-Unterstützung, alle gebauten Module &amp; Kalkulatoren, unsere Story seit 2004 und direkter Kontakt.
            </div>
          </div>
          <div class="pillar-link">Details öffnen →</div>
        </button>

      </section>

      <!-- Dezenter, geschäftlicher Hinweis zu beQ Messenger & Netzwerk -->
      <div class="subtle-note">
        <span>Direkter geschäftlicher Zugang zum <strong>beQ Messenger</strong>, zum Netzwerk und zur Einladung zum Investment:</span>
        <div class="subtle-links">
          <a href="${BEQ_LINKS.messenger}" target="_blank" rel="noopener noreferrer">Messenger ↗</a>
          <a href="${BEQ_LINKS.investment}">Investment-Anfrage</a>
        </div>
      </div>

      <!-- Kontaktformular -->
      <section id="kontakt" class="glass-card">
        <h2>Direkter Draht</h2>
        <p>Haben Sie Fragen zu einem der sechs Bereiche, zu einem Pilotprojekt oder zur Einladung ins Netzwerk? Schreiben Sie uns direkt:</p>
        <form action="mailto:${CONTACT.mail}" method="POST" enctype="text/plain">
          <input type="text" name="Name" placeholder="Name / Organisation" required>
          <input type="email" name="E-Mail" placeholder="E-Mail-Adresse" required>
          <textarea name="Nachricht" rows="4" placeholder="Kurze Beschreibung Ihres Anliegens..." required></textarea>
          <button type="submit" class="btn btn-solid" style="width:100%;">Anfrage an ${CONTACT.mail} senden</button>
        </form>
      </section>

      <!-- Pop-up Modal -->
      <div id="pillar-modal" class="modal-backdrop" onclick="if(event.target === this) closePillar()">
        <div id="pillar-modal-box" class="modal-box">
          <button type="button" class="modal-close" aria-label="Schließen" onclick="closePillar()">&times;</button>
          <div id="m-tag" class="modal-tag"></div>
          <div id="m-title" class="modal-title"></div>
          <p id="m-body" class="modal-body"></p>
          <ul id="m-list" class="modal-list"></ul>
          <div class="modal-actions">
            <a id="m-cta" href="#kontakt" class="modal-btn">Mehr</a>
            <a id="m-sec" href="#" class="modal-btn-outline">Schließen</a>
          </div>
        </div>
      </div>
    `);
  }
};
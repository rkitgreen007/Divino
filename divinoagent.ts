<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BorgoAI — Agenti AI Conversazionali per il Turismo Rurale Italiano</title>
  <style>
    :root {
      --bg-void: #050811;
      --bg-card: #0a1124;
      --bg-elevated: #0f172a;
      --border-subtle: rgba(59, 130, 246, 0.22);
      --accent: #2563eb;
      --accent-bright: #3b82f6;
      --text-main: #f8fafc;
      --text-muted: #94a3b8;
      --radius: 14px;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      background: radial-gradient(circle at 50% -10%, rgba(37, 99, 235, 0.28), transparent 55%), var(--bg-void);
      color: var(--text-main);
      line-height: 1.6;
      min-height: 100vh;
    }

    .container { max-width: 1120px; margin: 0 auto; padding: 0 20px; }

    header {
      position: sticky; top: 0; z-index: 20;
      backdrop-filter: blur(14px);
      background: rgba(5, 8, 17, 0.82);
      border-bottom: 1px solid var(--border-subtle);
    }

    .nav {
      display: flex; align-items: center; justify-content: space-between;
      height: 68px; gap: 16px;
    }

    .brand { font-weight: 700; font-size: 1.15rem; letter-spacing: -0.02em; color: #fff; text-decoration: none; }
    .brand span { color: var(--accent-bright); }

    .nav-links { display: flex; gap: 22px; flex-wrap: wrap; }
    .nav-links a { color: var(--text-muted); text-decoration: none; font-size: 0.92rem; }
    .nav-links a:hover { color: #fff; }

    .btn {
      display: inline-flex; align-items: center; justify-content: center;
      padding: 10px 18px; border-radius: 10px; font-weight: 600; font-size: 0.92rem;
      border: 1px solid transparent; cursor: pointer; text-decoration: none;
    }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-primary:hover { background: var(--accent-bright); }
    .btn-ghost { background: transparent; color: var(--text-main); border-color: var(--border-subtle); }

    .hero { padding: 72px 0 48px; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 36px; align-items: center; }
    .badge {
      display: inline-block; padding: 5px 12px; border-radius: 999px;
      background: rgba(37, 99, 235, 0.16); border: 1px solid var(--border-subtle);
      color: #93c5fd; font-size: 0.82rem; margin-bottom: 16px;
    }
    h1 { font-size: clamp(2rem, 4vw, 3.1rem); line-height: 1.12; letter-spacing: -0.03em; margin-bottom: 16px; }
    .hero p { color: var(--text-muted); font-size: 1.05rem; margin-bottom: 24px; }
    .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }

    .chat-card {
      background: var(--bg-card); border: 1px solid var(--border-subtle);
      border-radius: var(--radius); overflow: hidden; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }
    .chat-header { padding: 14px 18px; background: var(--bg-elevated); border-bottom: 1px solid var(--border-subtle); font-weight: 600; font-size: 0.92rem; }
    .chat-log { padding: 16px; display: flex; flex-direction: column; gap: 10px; max-height: 290px; overflow-y: auto; }
    .msg { padding: 10px 13px; border-radius: 12px; font-size: 0.9rem; max-width: 88%; }
    .msg.bot { background: rgba(37, 99, 235, 0.16); border: 1px solid rgba(59, 130, 246, 0.3); align-self: flex-start; }
    .msg.user { background: var(--bg-elevated); border: 1px solid rgba(148, 163, 184, 0.2); align-self: flex-end; }
    .chat-form { display: flex; gap: 8px; padding: 12px; border-top: 1px solid var(--border-subtle); background: var(--bg-elevated); }
    .chat-form input {
      flex: 1; background: var(--bg-void); border: 1px solid var(--border-subtle);
      color: #fff; padding: 9px 12px; border-radius: 8px; outline: none;
    }

    section { padding: 56px 0; }
    h2 { font-size: 1.75rem; letter-spacing: -0.02em; margin-bottom: 12px; }
    .section-sub { color: var(--text-muted); margin-bottom: 28px; }

    .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
    .tab {
      padding: 8px 14px; border-radius: 999px; background: var(--bg-card);
      border: 1px solid var(--border-subtle); color: var(--text-muted); cursor: pointer; font-size: 0.88rem;
    }
    .tab.active { background: var(--accent); color: #fff; border-color: var(--accent); }

    .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
    .card {
      background: var(--bg-card); border: 1px solid var(--border-subtle);
      border-radius: var(--radius); padding: 22px;
    }
    .card h3 { font-size: 1.08rem; margin-bottom: 8px; }
    .card p { color: var(--text-muted); font-size: 0.92rem; }

    .faq-item { border-bottom: 1px solid var(--border-subtle); }
    .faq-btn {
      width: 100%; text-align: left; background: none; border: none; color: #fff;
      padding: 16px 4px; font-size: 1rem; font-weight: 600; cursor: pointer;
      display: flex; justify-content: space-between; align-items: center;
    }
    .faq-panel { display: none; padding: 0 4px 16px; color: var(--text-muted); font-size: 0.94rem; }
    .faq-item.open .faq-panel { display: block; }

    dialog {
      margin: auto; background: var(--bg-card); color: #fff;
      border: 1px solid var(--border-subtle); border-radius: var(--radius);
      padding: 24px; max-width: 440px; width: calc(100% - 32px);
    }
    dialog::backdrop { background: rgba(0, 0, 0, 0.72); }
    dialog label { display: block; font-size: 0.85rem; color: var(--text-muted); margin-top: 12px; }
    dialog input, dialog textarea {
      width: 100%; margin-top: 6px; padding: 10px; border-radius: 8px;
      background: var(--bg-void); border: 1px solid var(--border-subtle); color: #fff;
    }
    .dialog-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px; }

    footer { border-top: 1px solid var(--border-subtle); padding: 32px 0; color: var(--text-muted); font-size: 0.88rem; }

    @media (max-width: 860px) {
      .hero, .grid-3 { grid-template-columns: 1fr; }
      .nav-links { display: none; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container nav">
      <a class="brand" href="#">Borgo<span>AI</span></a>
      <nav class="nav-links">
        <a href="#territori">Territori</a>
        <a href="#funzioni">Funzioni</a>
        <a href="#faq">FAQ</a>
      </nav>
      <button class="btn btn-primary" id="openDemo">Richiedi demo</button>
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <div>
        <div class="badge">AI Conversazionale · Turismo Rurale Italiano</div>
        <h1>Accoglienza su misura per borghi, agriturismi e masserie.</h1>
        <p>
          Automatizza prenotazioni, degustazioni in cantina, trasferimenti e richieste multilingua
          con risposte ancorate ai tuoi listini—mantenendo il controllo umano sui casi complessi.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" id="openDemoHero">Prenota una consulenza</button>
          <a class="btn btn-ghost" href="#territori">Esplora i territori</a>
        </div>
      </div>

      <div class="chat-card" aria-label="Demo assistente BorgoAI">
        <div class="chat-header">Concierge BorgoAI · Live Demo</div>
        <div class="chat-log" id="chatLog">
          <div class="msg bot">Buongiorno! Cerchi disponibilità in agriturismo, una degustazione o un itinerario nei borghi?</div>
        </div>
        <form class="chat-form" id="chatForm">
          <input id="chatInput" type="text" placeholder="Es. Degustazione Brunello per 4 persone..." required />
          <button class="btn btn-primary" type="submit">Invia</button>
        </form>
      </div>
    </section>

    <section id="territori">
      <h2>Itinerari e strutture per territorio</h2>
      <p class="section-sub">Seleziona un'area rurale per aggiornare i casi d'uso dell'assistente.</p>
      <div class="tabs" role="tablist" id="regionTabs">
        <button class="tab active" data-region="toscana">Toscana</button>
        <button class="tab" data-region="langhe">Langhe</button>
        <button class="tab" data-region="umbria">Umbria</button>
        <button class="tab" data-region="puglia">Puglia</button>
        <button class="tab" data-region="trentino">Trentino</button>
      </div>
      <div class="grid-3" id="regionCards"></div>
    </section>

    <section id="funzioni">
      <h2>Architettura pensata per l'ospitalità</h2>
      <p class="section-sub">Flussi guidati, dati verificati e passaggi fluidi al team di reception.</p>
      <div class="grid-3">
        <div class="card">
          <h3>Grounded KB &amp; PMS</h3>
          <p>Collega disponibilità camere, orari cantine e tariffe stagionali senza invenzioni.</p>
        </div>
        <div class="card">
          <h3>Omnicanale</h3>
          <p>Web widget, WhatsApp e voce con un'unica base di conoscenza multilingua.</p>
        </div>
        <div class="card">
          <h3>Handover umano</h3>
          <p>Trasferisce intolleranze critiche, gruppi numerosi e modifiche complesse allo staff.</p>
        </div>
      </div>
    </section>

    <section id="faq">
      <h2>Domande frequenti</h2>
      <div class="faq-item open">
        <button class="faq-btn" type="button">Quanto tempo richiede l'attivazione? <span>+</span></button>
        <div class="faq-panel">Un flusso FAQ base può essere attivo in poche ore; le integrazioni con PMS o booking engine richiedono in genere 1–3 settimane.</div>
      </div>
      <div class="faq-item">
        <button class="faq-btn" type="button">Come vengono gestite le richieste fuori catalogo? <span>+</span></button>
        <div class="faq-panel">L'agente raccoglie data, numero ospiti e preferenze, quindi apre un ticket nel gestionale del consorzio o della struttura.</div>
      </div>
      <div class="faq-item">
        <button class="faq-btn" type="button">I dati restano conformi al GDPR? <span>+</span></button>
        <div class="faq-panel">Sì, la configurazione prevede logging controllato, minimizzazione dei dati e hosting europeo.</div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">BorgoAI · Concierge AI per il turismo rurale italiano.</div>
  </footer>

  <dialog id="demoDialog">
    <form method="dialog" id="demoForm">
      <h3>Richiedi una demo BorgoAI</h3>
      <label>Struttura o consorzio <input type="text" required placeholder="Es. Tenuta Val d'Orcia" /></label>
      <label>Email di lavoro <input type="email" required placeholder="team@struttura.it" /></label>
      <label>Obiettivo principale <textarea rows="3" placeholder="Prenotazioni dirette, enoturismo, supporto WhatsApp..."></textarea></label>
      <div class="dialog-actions">
        <button class="btn btn-ghost" type="button" id="closeDemo">Annulla</button>
        <button class="btn btn-primary" type="submit">Invia richiesta</button>
      </div>
    </form>
  </dialog>

  <script>
    const REGIONS = {
      toscana: [
        { title: "Agriturismi in Val d'Orcia", desc: "Gestione check-in tardivi, tassa di soggiorno e pacchetti bici elettriche." },
        { title: "Cantine & Enoturismo", desc: "Prenotazione slot degustazione, abbinamenti e spedizioni cassa vino." },
        { title: "Borghi storici", desc: "Permessi ZTL, parcheggi convenzionati e guide locali in 6 lingue." }
      ],
      langhe: [
        { title: "Residenze tra i vigneti", desc: "Disponibilità weekend tartufo, transfer da Torino e colazioni dedicate." },
        { title: "Esperienze gastronomiche", desc: "Raccolta preferenze menu, allergie e conferme su WhatsApp." },
        { title: "Consorzi territoriali", desc: "Smistamento richieste gruppi e routing verso operatori certificati." }
      ],
      umbria: [
        { title: "Casali & Dimore", desc: "Prenotazione soggiorni settimanali, piscine stagionali e pet policy." },
        { title: "Frantoi & Artigianato", desc: "Calendario visite in frantoio e acquisto olio EVO." },
        { title: "Cammini rurali", desc: "Info tappe, deposito bagagli e assistenza meteo." }
      ],
      puglia: [
        { title: "Masserie fortificate", desc: "Concierge per eventi, corsi di cucina e navette per il litorale." },
        { title: "Trulli & Valle d'Itria", desc: "Istruzioni di accesso, climatizzazione e FAQ multilingua." },
        { title: "Escursioni costiere", desc: "Qualifica lead per uscite in barca e rientro al desk." }
      ],
      trentino: [
        { title: "Masi di montagna", desc: "Gestione mezza pensione, rifugi partner e noleggio attrezzatura." },
        { title: "Wellness alpino", desc: "Prenotazione fasce spa e regole di accesso." },
        { title: "Mobilità sostenibile", desc: "Guest card locali, orari navette e avvisi sentieri." }
      ]
    };

    const regionCards = document.getElementById("regionCards");
    const regionTabs = document.getElementById("regionTabs");

    function renderRegion(key) {
      const items = REGIONS[key] || REGIONS.toscana;
      regionCards.innerHTML = items.map(
        (item) => `<article class="card"><h3>${item.title}</h3><p>${item.desc}</p></article>`
      ).join("");
    }

    regionTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab");
      if (!btn) return;
      regionTabs.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      renderRegion(btn.dataset.region);
    });
    renderRegion("toscana");

    const chatLog = document.getElementById("chatLog");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");

    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      chatLog.insertAdjacentHTML("beforeend", `<div class="msg user">${text.replace(/</g, "&lt;")}</div>`);
      chatInput.value = "";

      const reply = text.toLowerCase().includes("degust") || text.toLowerCase().includes("brunello")
        ? "Ho trovato disponibilità per degustazioni in cantina alle 11:00 e alle 16:30. Vuoi che invii la richiesta al sommelier?"
        : "Ricevuto: ho registrato la richiesta e verificato le regole stagionali della struttura. Posso inoltrarla al desk per la conferma.";

      setTimeout(() => {
        chatLog.insertAdjacentHTML("beforeend", `<div class="msg bot">${reply}</div>`);
        chatLog.scrollTop = chatLog.scrollHeight;
      }, 280);
    });

    document.querySelectorAll(".faq-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.parentElement.classList.toggle("open");
      });
    });

    const dialog = document.getElementById("demoDialog");
    document.getElementById("openDemo").addEventListener("click", () => dialog.showModal());
    document.getElementById("openDemoHero").addEventListener("click", () => dialog.showModal());
    document.getElementById("closeDemo").addEventListener("click", () => dialog.close());
    document.getElementById("demoForm").addEventListener("submit", (e) => {
      e.preventDefault();
      dialog.close();
      chatLog.insertAdjacentHTML("beforeend", `<div class="msg bot">Richiesta demo registrata. Ti contatteremo con un flusso pilota per la tua area.</div>`);
    });
  </script>
</body>
</html>

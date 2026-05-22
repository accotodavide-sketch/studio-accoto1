export default function App() {
  const servizi = [
    {
      titolo: 'Progettazione architettonica civile e industriale',
      categoria: 'Architettura',
      testo:
        'Progetti per abitazioni, locali commerciali, strutture produttive e interventi edilizi complessi. Ogni soluzione viene studiata tenendo insieme estetica, funzionalità, normativa e fattibilità tecnica.',
      img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    },
    {
      titolo: 'Interior design',
      categoria: 'Spazi interni',
      testo:
        'Studio degli ambienti interni, distribuzione degli spazi, scelta di materiali, colori, finiture e illuminazione per valorizzare ogni immobile con soluzioni eleganti e funzionali.',
      img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    },
    {
      titolo: 'Sicurezza cantieri temporanei e mobili',
      categoria: 'Cantieri',
      testo:
        'Gestione tecnica della sicurezza nei cantieri, coordinamento delle attività, verifica documentale e supporto nella corretta applicazione delle prescrizioni previste dalla normativa.',
      img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    },
    {
      titolo: 'Pratiche di ristrutturazione edilizia e conservativa',
      categoria: 'Edilizia',
      testo:
        'Assistenza per interventi di manutenzione, recupero, ristrutturazione e conservazione degli immobili, dalla valutazione preliminare alla predisposizione della documentazione tecnica.',
      img: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80',
    },
    {
      titolo: 'Pratiche catastali, rilievi topografici e riconfinamenti',
      categoria: 'Catasto e rilievi',
      testo:
        'Gestione di pratiche catastali per terreni e fabbricati, rilievi topografici, aggiornamenti, riconfinamenti e supporto tecnico per la corretta individuazione delle proprietà.',
      img: 'https://images.unsplash.com/photo-1590644365607-1c5a6f4b0c34?auto=format&fit=crop&w=1200&q=80',
    },
    {
      titolo: 'Divisioni e successioni ereditarie',
      categoria: 'Patrimonio',
      testo:
        'Consulenza tecnica per divisioni patrimoniali, successioni, valutazioni immobiliari, ripartizione dei beni e predisposizione della documentazione necessaria.',
      img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    },
    {
      titolo: 'Certificazioni energetiche',
      categoria: 'Energia',
      testo:
        'Redazione di APE e valutazione delle prestazioni energetiche degli immobili, con attenzione alla normativa vigente e alla corretta classificazione dell’edificio.',
      img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
    },
    {
      titolo: 'Attestazioni di agibilità',
      categoria: 'Conformità',
      testo:
        'Predisposizione della documentazione tecnica necessaria per attestare sicurezza, igiene, salubrità, risparmio energetico e conformità dell’immobile.',
      img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    },
    {
      titolo: 'Consulenza tecnico-legale',
      categoria: 'Perizie',
      testo:
        'Supporto tecnico in ambito edilizio, catastale, urbanistico e immobiliare per controversie, verifiche documentali, accertamenti, perizie e valutazioni professionali.',
      img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  return (
    <div className="site">
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: Inter, Arial, Helvetica, sans-serif;
          background: #08111f;
          color: #f8fafc;
        }

        .site {
          min-height: 100vh;
          overflow-x: hidden;
          background:
            radial-gradient(circle at top left, rgba(19, 184, 166, 0.24), transparent 32%),
            radial-gradient(circle at 80% 10%, rgba(245, 158, 11, 0.20), transparent 28%),
            linear-gradient(180deg, #07111f 0%, #0d1b2f 42%, #f6f0e6 42%, #f6f0e6 100%);
        }

        .navbar {
          position: fixed;
          top: 18px;
          left: 50%;
          transform: translateX(-50%);
          width: min(1180px, calc(100% - 34px));
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-radius: 999px;
          background: rgba(7, 17, 31, 0.72);
          border: 1px solid rgba(255, 255, 255, 0.14);
          backdrop-filter: blur(20px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.28);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: white;
        }

        .brand-icon {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: linear-gradient(135deg, #d6a643, #fff0b8);
          color: #07111f;
          font-weight: 900;
          box-shadow: 0 0 30px rgba(214, 166, 67, 0.45);
        }

        .brand strong {
          display: block;
          font-size: 15px;
          letter-spacing: .3px;
        }

        .brand span {
          display: block;
          color: #bad3d1;
          font-size: 12px;
          margin-top: 2px;
        }

        .navlinks {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .navlinks a {
          color: #e5eef7;
          text-decoration: none;
          font-size: 13px;
          padding: 10px 13px;
          border-radius: 999px;
          transition: .25s ease;
        }

        .navlinks a:hover {
          background: rgba(255, 255, 255, 0.10);
          color: #ffd978;
        }

        .nav-cta {
          background: linear-gradient(135deg, #d6a643, #ffe09a);
          color: #0b1323 !important;
          font-weight: 800;
        }

        .hero {
          position: relative;
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          gap: 54px;
          align-items: center;
          padding: 150px 7% 95px;
        }

        .hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(90deg, rgba(7, 17, 31, 0.96), rgba(7, 17, 31, 0.72), rgba(7, 17, 31, 0.92)),
            url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80");
          background-size: cover;
          background-position: center;
          z-index: 0;
        }

        .hero::after {
          content: "";
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          height: 120px;
          background: linear-gradient(180deg, transparent, #f6f0e6);
          z-index: 1;
        }

        .hero-content,
        .hero-visual {
          position: relative;
          z-index: 2;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: 999px;
          color: #ffe3a3;
          background: rgba(214, 166, 67, 0.12);
          border: 1px solid rgba(255, 217, 120, 0.28);
          box-shadow: inset 0 0 30px rgba(214, 166, 67, 0.08);
          margin-bottom: 24px;
          font-size: 14px;
        }

        .pulse {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #35e0c4;
          box-shadow: 0 0 0 0 rgba(53, 224, 196, .7);
          animation: pulse 1.8s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(53, 224, 196, .7); }
          70% { box-shadow: 0 0 0 12px rgba(53, 224, 196, 0); }
          100% { box-shadow: 0 0 0 0 rgba(53, 224, 196, 0); }
        }

        .hero h1 {
          font-size: clamp(42px, 6.4vw, 86px);
          line-height: .94;
          letter-spacing: -3px;
          margin-bottom: 26px;
          max-width: 900px;
        }

        .gradient-text {
          background: linear-gradient(135deg, #ffffff 0%, #ffe6a7 48%, #35e0c4 100%);
          -webkit-background-clip: text;
          color: transparent;
        }

        .hero p {
          font-size: 19px;
          line-height: 1.75;
          color: #d7e1ea;
          max-width: 720px;
          margin-bottom: 34px;
        }

        .hero-actions {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 38px;
        }

        .btn {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 52px;
          padding: 0 22px;
          border-radius: 999px;
          text-decoration: none;
          font-weight: 900;
          transition: .25s ease;
        }

        .btn-gold {
          color: #08111f;
          background: linear-gradient(135deg, #d6a643, #ffe4a3);
          box-shadow: 0 15px 40px rgba(214, 166, 67, .30);
        }

        .btn-gold:hover {
          transform: translateY(-3px);
          box-shadow: 0 22px 55px rgba(214, 166, 67, .42);
        }

        .btn-glass {
          color: white;
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.18);
          backdrop-filter: blur(14px);
        }

        .btn-glass:hover {
          background: rgba(255,255,255,.15);
          transform: translateY(-3px);
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(120px, 1fr));
          gap: 14px;
          max-width: 690px;
        }

        .stat {
          padding: 18px;
          border-radius: 22px;
          background: rgba(255,255,255,.07);
          border: 1px solid rgba(255,255,255,.12);
          backdrop-filter: blur(14px);
        }

        .stat strong {
          display: block;
          font-size: 26px;
          color: #ffe09a;
          margin-bottom: 4px;
        }

        .stat span {
          font-size: 13px;
          color: #cbd5e1;
        }

        .hero-visual {
          min-height: 560px;
          display: grid;
          place-items: center;
        }

        .visual-card {
          position: relative;
          width: min(460px, 100%);
          border-radius: 38px;
          overflow: hidden;
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.16);
          backdrop-filter: blur(18px);
          box-shadow: 0 35px 90px rgba(0,0,0,.42);
          animation: float 5s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-16px); }
        }

        .visual-card img {
          width: 100%;
          height: 420px;
          object-fit: cover;
          display: block;
        }

        .visual-info {
          padding: 26px;
        }

        .visual-info small {
          color: #ffd978;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 900;
        }

        .visual-info h3 {
          margin-top: 9px;
          font-size: 26px;
          line-height: 1.15;
        }

        .floating-note {
          position: absolute;
          right: -26px;
          top: 70px;
          width: 190px;
          padding: 18px;
          border-radius: 24px;
          background: linear-gradient(135deg, rgba(53, 224, 196, .92), rgba(18, 120, 111, .94));
          color: #031016;
          font-weight: 900;
          box-shadow: 0 25px 60px rgba(0,0,0,.32);
        }

        .floating-note span {
          display: block;
          margin-top: 5px;
          font-size: 12px;
          color: rgba(3,16,22,.72);
        }

        section {
          position: relative;
          padding: 95px 7%;
        }

        .light {
          background: #f6f0e6;
          color: #102033;
        }

        .section-head {
          max-width: 900px;
          margin-bottom: 46px;
        }

        .section-head.center {
          margin-left: auto;
          margin-right: auto;
          text-align: center;
        }

        .tag {
          display: inline-block;
          color: #0f766e;
          background: rgba(15,118,110,.10);
          border: 1px solid rgba(15,118,110,.18);
          padding: 8px 13px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .section-head h2 {
          font-size: clamp(34px, 4.5vw, 58px);
          line-height: 1;
          letter-spacing: -2px;
          margin-bottom: 18px;
          color: #0b1323;
        }

        .section-head p {
          font-size: 18px;
          line-height: 1.75;
          color: #586474;
        }

        .studio-grid {
          display: grid;
          grid-template-columns: .95fr 1.05fr;
          gap: 42px;
          align-items: center;
        }

        .studio-photo {
          position: relative;
          min-height: 620px;
          border-radius: 42px;
          overflow: hidden;
          box-shadow: 0 30px 90px rgba(11,19,35,.18);
        }

        .studio-photo img {
          width: 100%;
          height: 100%;
          min-height: 620px;
          object-fit: cover;
          display: block;
        }

        .studio-photo::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 35%, rgba(8,17,31,.74));
        }

        .photo-caption {
          position: absolute;
          left: 28px;
          right: 28px;
          bottom: 28px;
          z-index: 2;
          padding: 24px;
          border-radius: 28px;
          color: white;
          background: rgba(255,255,255,.11);
          border: 1px solid rgba(255,255,255,.2);
          backdrop-filter: blur(16px);
        }

        .photo-caption strong {
          display: block;
          font-size: 24px;
          margin-bottom: 8px;
        }

        .studio-content {
          display: grid;
          gap: 18px;
        }

        .premium-box {
          border-radius: 34px;
          padding: 32px;
          background: rgba(255,255,255,.72);
          border: 1px solid rgba(11,19,35,.08);
          box-shadow: 0 25px 70px rgba(11,19,35,.08);
        }

        .premium-box h3 {
          font-size: 28px;
          margin-bottom: 14px;
          color: #0b1323;
        }

        .premium-box p {
          color: #566274;
          line-height: 1.75;
          font-size: 16px;
        }

        .mini-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .mini-card {
          padding: 24px;
          border-radius: 28px;
          background: #0b1323;
          color: white;
          box-shadow: 0 22px 60px rgba(11,19,35,.18);
        }

        .mini-card:nth-child(2) {
          background: linear-gradient(135deg, #0f766e, #13b8a6);
          color: #031016;
        }

        .mini-card strong {
          display: block;
          font-size: 34px;
          margin-bottom: 8px;
          color: #ffe09a;
        }

        .mini-card:nth-child(2) strong {
          color: #04201d;
        }

        .services {
          background:
            linear-gradient(180deg, #f6f0e6 0%, #efe4d3 100%);
          color: #0b1323;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 26px;
        }

        .service-card {
          group: card;
          position: relative;
          overflow: hidden;
          min-height: 430px;
          border-radius: 34px;
          background: #111;
          box-shadow: 0 24px 70px rgba(11,19,35,.14);
          transition: .35s ease;
        }

        .service-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 35px 95px rgba(11,19,35,.23);
        }

        .service-card img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: .45s ease;
        }

        .service-card:hover img {
          transform: scale(1.08);
        }

        .service-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(7,17,31,.05) 0%, rgba(7,17,31,.48) 35%, rgba(7,17,31,.94) 100%);
        }

        .service-content {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 2;
          padding: 28px;
          color: white;
        }

        .service-content small {
          display: inline-block;
          color: #08111f;
          background: #ffe09a;
          padding: 7px 10px;
          border-radius: 999px;
          font-weight: 900;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 14px;
        }

        .service-content h3 {
          font-size: 23px;
          line-height: 1.13;
          margin-bottom: 12px;
        }

        .service-content p {
          color: #dce5ed;
          line-height: 1.65;
          font-size: 15px;
        }

        .method {
          background:
            radial-gradient(circle at top right, rgba(53,224,196,.18), transparent 30%),
            linear-gradient(135deg, #07111f, #0c1e35 55%, #08111f);
          color: white;
        }

        .method .section-head h2 {
          color: white;
        }

        .method .section-head p {
          color: #cbd5e1;
        }

        .method .tag {
          color: #ffe09a;
          background: rgba(214,166,67,.13);
          border-color: rgba(214,166,67,.25);
        }

        .steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .step {
          position: relative;
          overflow: hidden;
          padding: 30px;
          border-radius: 32px;
          background: rgba(255,255,255,.07);
          border: 1px solid rgba(255,255,255,.13);
          backdrop-filter: blur(16px);
          min-height: 270px;
        }

        .step::before {
          content: "";
          position: absolute;
          width: 160px;
          height: 160px;
          border-radius: 50%;
          right: -70px;
          top: -70px;
          background: rgba(214,166,67,.18);
        }

        .step-num {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          border-radius: 18px;
          background: linear-gradient(135deg, #d6a643, #ffe09a);
          color: #08111f;
          font-weight: 1000;
          font-size: 20px;
          margin-bottom: 25px;
        }

        .step h3 {
          font-size: 22px;
          margin-bottom: 12px;
        }

        .step p {
          color: #cbd5e1;
          line-height: 1.7;
        }

        .contact {
          background: #f6f0e6;
          color: #0b1323;
        }

        .contact-wrap {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          gap: 30px;
          align-items: stretch;
        }

        .contact-card {
          position: relative;
          overflow: hidden;
          padding: 36px;
          border-radius: 38px;
          background:
            radial-gradient(circle at top right, rgba(255,224,154,.35), transparent 35%),
            linear-gradient(135deg, #0b1323, #10263f);
          color: white;
          box-shadow: 0 30px 90px rgba(11,19,35,.22);
        }

        .contact-card h3 {
          font-size: 33px;
          line-height: 1.05;
          margin-bottom: 20px;
        }

        .contact-card p {
          color: #cbd5e1;
          line-height: 1.7;
          margin-bottom: 24px;
        }

        .contact-list {
          display: grid;
          gap: 15px;
          margin-bottom: 26px;
        }

        .contact-item {
          padding: 16px;
          border-radius: 20px;
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.12);
        }

        .contact-item strong {
          display: block;
          color: #ffe09a;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 5px;
        }

        .contact-item a {
          color: white;
          text-decoration: none;
          font-weight: 800;
        }

        .map-box {
          min-height: 620px;
          border-radius: 38px;
          overflow: hidden;
          box-shadow: 0 30px 90px rgba(11,19,35,.16);
          border: 1px solid rgba(11,19,35,.08);
        }

        iframe {
          width: 100%;
          height: 100%;
          min-height: 620px;
          border: 0;
          display: block;
        }

        .footer {
          background: #07111f;
          color: #cbd5e1;
          padding: 34px 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          border-top: 1px solid rgba(255,255,255,.08);
        }

        .footer strong {
          color: white;
        }

        .whatsapp {
          position: fixed;
          right: 22px;
          bottom: 22px;
          z-index: 2000;
          width: 64px;
          height: 64px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          text-decoration: none;
          color: white;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          font-size: 28px;
          box-shadow: 0 20px 60px rgba(22,163,74,.45);
          transition: .25s ease;
        }

        .whatsapp:hover {
          transform: translateY(-5px) scale(1.05);
        }

        @media (max-width: 1050px) {
          .hero,
          .studio-grid,
          .contact-wrap {
            grid-template-columns: 1fr;
          }

          .hero {
            padding-top: 135px;
          }

          .hero-visual {
            min-height: auto;
          }

          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .steps {
            grid-template-columns: repeat(2, 1fr);
          }

          .floating-note {
            right: 18px;
          }
        }

        @media (max-width: 760px) {
          .navbar {
            top: 10px;
            border-radius: 26px;
            align-items: flex-start;
            flex-direction: column;
          }

          .navlinks {
            flex-wrap: wrap;
          }

          .navlinks a {
            padding: 8px 10px;
            font-size: 12px;
          }

          .hero {
            padding: 150px 6% 80px;
          }

          .hero h1 {
            letter-spacing: -1.7px;
          }

          .hero p {
            font-size: 17px;
          }

          .hero-stats,
          .services-grid,
          .steps,
          .mini-grid {
            grid-template-columns: 1fr;
          }

          section {
            padding: 72px 6%;
          }

          .studio-photo,
          .studio-photo img {
            min-height: 430px;
          }

          .service-card {
            min-height: 420px;
          }

          .map-box,
          iframe {
            min-height: 430px;
          }

          .footer {
            font-size: 14px;
          }
        }
      `}</style>

      <nav className="navbar">
        <a href="#home" className="brand">
          <div className="brand-icon">A</div>
          <div>
            <strong>Studio Tecnico Accoto</strong>
            <span>Geom. Roberto Accoto</span>
          </div>
        </a>

        <div className="navlinks">
          <a href="#studio">Studio</a>
          <a href="#servizi">Servizi</a>
          <a href="#metodo">Metodo</a>
          <a href="#contatti" className="nav-cta">
            Contatti
          </a>
        </div>
      </nav>

      <header className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="pulse"></span>
            Studio tecnico a Muro Leccese
          </div>

          <h1>
            Tecnica, progetto e precisione per dare valore al tuo{' '}
            <span className="gradient-text">immobile.</span>
          </h1>

          <p>
            Lo Studio Tecnico del Geom. Roberto Accoto affianca privati, imprese
            e professionisti nella progettazione, nelle pratiche edilizie e
            catastali, nella sicurezza cantieri, nei rilievi e nella consulenza
            tecnico-legale.
          </p>

          <div className="hero-actions">
            <a className="btn btn-gold" href="#contatti">
              Richiedi consulenza →
            </a>
            <a className="btn btn-glass" href="#servizi">
              Esplora i servizi
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <strong>360°</strong>
              <span>Assistenza tecnica completa</span>
            </div>
            <div className="stat">
              <strong>9</strong>
              <span>Aree di specializzazione</span>
            </div>
            <div className="stat">
              <strong>LE</strong>
              <span>Operatività nel Salento</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <img
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
              alt="Studio tecnico elegante"
            />
            <div className="visual-info">
              <small>Approccio professionale</small>
              <h3>Dal sopralluogo alla pratica conclusa.</h3>
            </div>
            <div className="floating-note">
              Pratiche edilizie, catastali e progettazione
              <span>Gestione precisa e documentata</span>
            </div>
          </div>
        </div>
      </header>

      <section className="light" id="studio">
        <div className="studio-grid">
          <div className="studio-photo">
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
              alt="Interno moderno"
            />
            <div className="photo-caption">
              <strong>Soluzioni tecniche su misura</strong>
              <span>
                Ogni incarico viene seguito con attenzione, metodo e
                responsabilità.
              </span>
            </div>
          </div>

          <div className="studio-content">
            <div className="section-head">
              <span className="tag">Lo Studio</span>
              <h2>
                Un partner tecnico per costruire, regolarizzare e valorizzare.
              </h2>
              <p>
                Lo Studio Tecnico Accoto offre un servizio professionale pensato
                per accompagnare il cliente in ogni fase: analisi,
                progettazione, documentazione, pratiche e consulenza.
              </p>
            </div>

            <div className="premium-box">
              <h3>Chiarezza, metodo e precisione.</h3>
              <p>
                Ogni intervento viene affrontato con una visione completa:
                aspetti tecnici, urbanistici, catastali, energetici e
                documentali vengono coordinati per offrire un risultato
                ordinato, sicuro e conforme.
              </p>
            </div>

            <div className="mini-grid">
              <div className="mini-card">
                <strong>01</strong>
                Analisi tecnica preliminare
              </div>
              <div className="mini-card">
                <strong>02</strong>
                Gestione completa della pratica
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services" id="servizi">
        <div className="section-head center">
          <span className="tag">Servizi</span>
          <h2>Competenze tecniche per ogni esigenza immobiliare.</h2>
          <p>
            Dalla progettazione alle pratiche catastali, dalla sicurezza dei
            cantieri alla consulenza tecnico-legale: un unico riferimento per
            seguire ogni passaggio con professionalità.
          </p>
        </div>

        <div className="services-grid">
          {servizi.map((servizio) => (
            <article className="service-card" key={servizio.titolo}>
              <img src={servizio.img} alt={servizio.titolo} />
              <div className="service-content">
                <small>{servizio.categoria}</small>
                <h3>{servizio.titolo}</h3>
                <p>{servizio.testo}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="method" id="metodo">
        <div className="section-head center">
          <span className="tag">Metodo</span>
          <h2>Un processo ordinato, chiaro e professionale.</h2>
          <p>
            Ogni incarico segue un percorso preciso, così il cliente sa sempre
            quali sono i passaggi, i documenti necessari e gli obiettivi finali.
          </p>
        </div>

        <div className="steps">
          <div className="step">
            <div className="step-num">1</div>
            <h3>Primo confronto</h3>
            <p>
              Ascolto delle esigenze, raccolta delle informazioni e definizione
              dell’obiettivo tecnico.
            </p>
          </div>

          <div className="step">
            <div className="step-num">2</div>
            <h3>Sopralluogo e verifica</h3>
            <p>
              Analisi dello stato dei luoghi, della documentazione e della
              situazione urbanistica o catastale.
            </p>
          </div>

          <div className="step">
            <div className="step-num">3</div>
            <h3>Soluzione tecnica</h3>
            <p>
              Elaborazione della strategia operativa, degli elaborati e delle
              pratiche necessarie.
            </p>
          </div>

          <div className="step">
            <div className="step-num">4</div>
            <h3>Gestione finale</h3>
            <p>
              Presentazione, monitoraggio e completamento dell’incarico fino
              alla chiusura della pratica.
            </p>
          </div>
        </div>
      </section>

      <section className="contact" id="contatti">
        <div className="section-head center">
          <span className="tag">Contatti</span>
          <h2>Hai bisogno di una consulenza tecnica?</h2>
          <p>
            Contatta lo Studio Tecnico Accoto per informazioni su progettazione,
            pratiche edilizie, catasto, rilievi, certificazioni o consulenze.
          </p>
        </div>

        <div className="contact-wrap">
          <div className="contact-card">
            <h3>Studio Tecnico Geom. Roberto Accoto</h3>
            <p>
              Sede a Muro Leccese. Supporto tecnico per privati, imprese,
              professionisti e proprietà immobiliari.
            </p>

            <div className="contact-list">
              <div className="contact-item">
                <strong>Sede</strong>
                Via Tripoli 37/C, Muro Leccese
              </div>

              <div className="contact-item">
                <strong>Recapito studio</strong>
                Via Dante Alighieri 18/B, 73036 Muro Leccese (LE)
              </div>

              <div className="contact-item">
                <strong>Telefono</strong>
                <a href="tel:0836341799">0836 341799</a>
              </div>

              <div className="contact-item">
                <strong>Cellulare</strong>
                <a href="tel:3899768918">389 9768918</a>
              </div>

              <div className="contact-item">
                <strong>Email</strong>
                <a href="mailto:studiotecnicoaccoto@gmail.com">
                  studiotecnicoaccoto@gmail.com
                </a>
                <br />
                <a href="mailto:info@studioaccoto.it">info@studioaccoto.it</a>
              </div>

              <div className="contact-item">
                <strong>Partita IVA</strong>
                02530080759
              </div>
            </div>

            <a
              className="btn btn-gold"
              href="mailto:studiotecnicoaccoto@gmail.com"
            >
              Scrivi una email →
            </a>
          </div>

          <div className="map-box">
            <iframe
              title="Mappa Studio Tecnico Accoto"
              src="https://www.google.com/maps?q=Via%20Dante%20Alighieri%2018%2FB%2073036%20Muro%20Leccese%20LE&output=embed"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div>
          <strong>Studio Tecnico Accoto</strong> — Geom. Roberto Accoto
        </div>
        <div>Muro Leccese (LE) · P.IVA 02530080759</div>
      </footer>

      <a
        className="whatsapp"
        href="https://wa.me/393899768918"
        target="_blank"
        rel="noreferrer"
        aria-label="Contatta su WhatsApp"
      >
        ☎
      </a>
    </div>
  );
}

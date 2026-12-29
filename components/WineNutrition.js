import React from 'react';
import Head from 'next/head';
import { AurumTerraSygnet } from './AurumTerraLogo';

// Default palette (Frankovka-style dark label) used when a wine has no theme.
const DEFAULT_THEME = {
  label: '#26070F', // main label field
  page: '#0B0B0B', // side panels of the label
  accent: '#F4A9BC', // script "a", vintage, wine type
  text: '#FFFFFF',
  muted: 'rgba(255, 255, 255, 0.7)',
  line: 'rgba(255, 255, 255, 0.35)',
  panel: '#333333', // "Idealne do" box
};

const WineNutrition = ({ wineData }) => {
  const {
    name,
    vintage,
    alcoholContent,
    energyValueKj,
    caloriesPer100ml,
    fat,
    saturatedFat,
    carbohydratesPer100ml,
    sugarsPer100ml,
    protein,
    salt,
    sulphites,
    allergens,
    servingTemp,
    region,
    grapeVariety,
    wineType,
    producer,
    producerAddress,
    batch,
    volume,
    description,
    characteristics,
    pairings,
    image,
    theme: themeOverrides,
  } = wineData;

  const theme = { ...DEFAULT_THEME, ...themeOverrides };
  const cssVars = {
    '--label': theme.label,
    '--page': theme.page,
    '--accent': theme.accent,
    '--text': theme.text,
    '--muted': theme.muted,
    '--line': theme.line,
    '--panel': theme.panel,
  };

  return (
    <>
      <Head>
        <title>{`${name} ${vintage} – Aurum Terra`}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content={theme.label} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="page" style={cssVars}>
        <main className="card">
          {/* Hero — mirrors the front of the label */}
          <div className="topbar">
            <AurumTerraSygnet className="topbar-mark" />
            <div className="topbar-text">
              <span className="topbar-name">aurum terra</span>
              <span className="topbar-sub">Winnica · Złoty Stok</span>
            </div>
          </div>

          <header className="hero">
            <div className="brand">
              <span className="wordmark">aurum terra</span>
              <span className="vintage">{vintage}</span>
            </div>
            <div className="hero-mark">
              <AurumTerraSygnet />
            </div>
            <h1 className="wine-name">{name}</h1>
          </header>

          {image && (
            <div className="photo">
              <img src={image} alt={`Butelka ${name} ${vintage}`} />
            </div>
          )}

          {/* Description — mirrors the right panel of the label */}
          <section className="section">
            {wineType && <p className="wine-type">{wineType}</p>}
            {description && <p className="description">{description}</p>}
            {characteristics && <p className="characteristics">{characteristics}</p>}

            {pairings && pairings.length > 0 && (
              <div className="pairings">
                <p className="pairings-title">Idealne do:</p>
                <ul>
                  {pairings.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {servingTemp && (
              <p className="serving">
                Najlepiej serwować w temperaturze <strong>{servingTemp}</strong>.
              </p>
            )}
          </section>

          {/* Key facts */}
          <section className="section facts">
            {grapeVariety && (
              <div className="fact">
                <span className="fact-label">Odmiana</span>
                <span className="fact-value">{grapeVariety}</span>
              </div>
            )}
            {region && (
              <div className="fact">
                <span className="fact-label">Region</span>
                <span className="fact-value">{region}</span>
              </div>
            )}
            {volume && (
              <div className="fact">
                <span className="fact-label">Pojemność</span>
                <span className="fact-value">{volume}</span>
              </div>
            )}
            <div className="fact">
              <span className="fact-label">Alkohol</span>
              <span className="fact-value">{alcoholContent}% obj.</span>
            </div>
          </section>

          {/* Nutrition table */}
          <section className="section">
            <h2 className="section-title">Wartość odżywcza</h2>
            <p className="section-subtitle">w 100 ml produktu</p>

            <div className="nutri-table">
              <div className="nutri-row highlight">
                <span>Wartość energetyczna</span>
                <span>
                  {energyValueKj ? `${energyValueKj} kJ / ` : ''}
                  {caloriesPer100ml} kcal
                </span>
              </div>
              <div className="nutri-row">
                <span>Tłuszcz</span>
                <span>{fat || '0'} g</span>
              </div>
              <div className="nutri-row indent">
                <span>w tym kwasy tłuszczowe nasycone</span>
                <span>{saturatedFat || '0'} g</span>
              </div>
              <div className="nutri-row">
                <span>Węglowodany</span>
                <span>{carbohydratesPer100ml || '0'} g</span>
              </div>
              <div className="nutri-row indent">
                <span>w tym cukry</span>
                <span>{sugarsPer100ml || '0'} g</span>
              </div>
              <div className="nutri-row">
                <span>Białko</span>
                <span>{protein || '0'} g</span>
              </div>
              <div className="nutri-row">
                <span>Sól</span>
                <span>{salt || '0'} g</span>
              </div>
            </div>
          </section>

          {/* Allergens & producer */}
          <section className="section small">
            {sulphites && (
              <p>
                <strong>{sulphites}.</strong>
              </p>
            )}
            {allergens && <p>{allergens}.</p>}

            {(producer || producerAddress) && (
              <div className="producer">
                <p className="fact-label">Wyprodukowano i zabutelkowano przez</p>
                {producer && <p>{producer}</p>}
                {producerAddress &&
                  producerAddress.map((line) => <p key={line}>{line}</p>)}
              </div>
            )}

            {batch && (
              <p className="batch">
                Numer partii: <span>{batch}</span>
              </p>
            )}
          </section>

          <footer className="footer">
            <div className="band">
              <span>Złoty Stok</span>
              <span className="dash" />
              <span>Góry Złote</span>
              <span className="dash" />
              <span>Sudety</span>
            </div>
            <p className="warning">
              Spożywaj odpowiedzialnie. Nadmierne spożywanie alkoholu szkodzi zdrowiu.
            </p>
          </footer>
        </main>

        <style jsx>{`
          .page {
            min-height: 100vh;
            background: var(--page);
            color: var(--text);
            font-family: 'Outfit', 'Helvetica Neue', Arial, sans-serif;
            font-weight: 300;
            -webkit-font-smoothing: antialiased;
          }

          /* Reset global site styles (index.scss: p letter-spacing, italic serif headings) */
          :where(.page) p,
          :where(.page) h1,
          :where(.page) h2 {
            font-family: inherit;
            font-style: normal;
            letter-spacing: normal;
            line-height: 1.5;
          }

          .card {
            max-width: 560px;
            margin: 0 auto;
            background: var(--page);
          }

          /* Hero */
          .hero {
            position: relative;
            overflow: hidden;
            background: var(--label);
            padding: 32px 28px 28px;
            min-height: 420px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }

          .brand {
            position: relative;
            z-index: 1;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            line-height: 1;
          }

          .wordmark {
            font-size: 2.1rem;
            font-weight: 600;
            letter-spacing: 0.01em;
            color: var(--text);
          }

          .vintage {
            margin-top: 8px;
            font-size: 1.6rem;
            font-weight: 400;
            color: var(--accent);
          }

          /* Small logo bar — like the top-left corner of the label */
          .topbar {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 18px 28px;
            background: var(--page);
            color: var(--text);
          }

          .topbar :global(.topbar-mark) {
            width: 30px;
            height: auto;
            flex-shrink: 0;
          }

          .topbar-text {
            display: flex;
            flex-direction: column;
            line-height: 1.1;
          }

          .topbar-name {
            font-size: 1.15rem;
            font-weight: 600;
          }

          .topbar-sub {
            font-size: 0.62rem;
            font-weight: 400;
            letter-spacing: 0.08em;
            text-transform: uppercase;
          }

          /* Large sygnet — the big "a" on the label */
          .hero-mark {
            position: absolute;
            left: 50%;
            top: 44px;
            transform: translateX(-56%);
            width: 64%;
            max-width: 320px;
            color: var(--accent);
            pointer-events: none;
          }

          .hero-mark :global(svg) {
            display: block;
            width: 100%;
            height: auto;
          }

          .wine-name {
            position: relative;
            z-index: 1;
            margin: 48px 0 0;
            font-size: 2.2rem;
            font-weight: 400;
            line-height: 1.1;
            color: var(--text);
            text-align: left;
          }

          /* Photo */
          .photo {
            background: #f1f1ef;
          }

          .photo img {
            display: block;
            width: 100%;
            max-width: 460px;
            height: auto;
            margin: 0 auto;
          }

          /* Sections */
          .section {
            padding: 28px;
            border-bottom: 1px solid var(--line);
          }

          .wine-type {
            margin: 0 0 14px;
            font-size: 1.15rem;
            font-weight: 600;
            color: var(--accent);
          }

          .description {
            margin: 0;
            font-size: 1.05rem;
            line-height: 1.6;
          }

          .characteristics {
            margin: 22px 0 0;
            padding: 12px 0;
            border-top: 1px solid var(--line);
            border-bottom: 1px solid var(--line);
            text-align: center;
            font-weight: 500;
            letter-spacing: 0.02em;
          }

          .pairings {
            margin-top: 22px;
            padding: 18px 20px;
            background: var(--panel);
          }

          .pairings-title {
            margin: 0 0 10px;
            font-size: 0.95rem;
            font-weight: 500;
          }

          .pairings ul {
            margin: 0;
            padding: 0;
            list-style: none;
          }

          .pairings li {
            position: relative;
            padding: 6px 0 6px 20px;
            font-size: 1rem;
          }

          .pairings li::before {
            content: '';
            position: absolute;
            left: 0;
            top: 50%;
            width: 8px;
            height: 8px;
            margin-top: -4px;
            border-radius: 50%;
            background: var(--accent);
          }

          .serving {
            margin: 20px 0 0;
            font-size: 0.95rem;
            color: var(--muted);
          }

          .serving strong {
            color: var(--text);
            font-weight: 500;
          }

          /* Facts */
          .facts {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px 24px;
          }

          .fact {
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .fact-label {
            font-size: 0.75rem;
            font-weight: 500;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--muted);
          }

          .fact-value {
            font-size: 1.05rem;
            font-weight: 400;
          }

          /* Nutrition */
          .section-title {
            margin: 0;
            font-size: 1.4rem;
            font-weight: 500;
          }

          .section-subtitle {
            margin: 4px 0 18px;
            font-size: 0.9rem;
            color: var(--muted);
          }

          .nutri-table {
            border-top: 1px solid var(--line);
          }

          .nutri-row {
            display: flex;
            justify-content: space-between;
            gap: 16px;
            padding: 12px 0;
            border-bottom: 1px solid var(--line);
            font-size: 1rem;
          }

          .nutri-row span:last-child {
            font-weight: 500;
            white-space: nowrap;
          }

          .nutri-row.indent span:first-child {
            padding-left: 16px;
            font-size: 0.92rem;
            color: var(--muted);
          }

          .nutri-row.highlight {
            margin: 0 -12px;
            padding: 14px 12px;
            background: var(--accent);
            color: var(--label);
            border-bottom: none;
            font-weight: 500;
          }

          /* Small print */
          .small p {
            margin: 0 0 6px;
            font-size: 0.92rem;
            line-height: 1.5;
          }

          .small strong {
            font-weight: 500;
            color: var(--accent);
          }

          .producer {
            margin-top: 18px;
          }

          .producer .fact-label {
            margin-bottom: 8px;
          }

          .batch {
            margin-top: 18px !important;
            color: var(--muted);
          }

          .batch span {
            color: var(--text);
            font-weight: 500;
          }

          /* Footer */
          .footer {
            padding: 0 0 32px;
          }

          .band {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            padding: 12px 16px;
            background: var(--accent);
            color: var(--label);
            font-size: 0.8rem;
            font-weight: 500;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }

          .dash {
            width: 28px;
            height: 1px;
            background: currentColor;
          }

          .warning {
            margin: 20px 28px 0;
            font-size: 0.82rem;
            text-align: center;
            color: var(--muted);
          }

          @media (min-width: 600px) {
            .page {
              padding: 32px 0;
            }

            .card {
              box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
            }
          }

          @media (max-width: 480px) {
            /* On narrow screens the sygnet would overlap the wordmark */
            .hero-mark {
              top: 112px;
            }
          }

          @media (max-width: 380px) {
            .wordmark {
              font-size: 1.8rem;
            }

            .wine-name {
              font-size: 1.9rem;
            }

            .band {
              gap: 8px;
              letter-spacing: 0.08em;
            }

            .dash {
              width: 16px;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default WineNutrition;

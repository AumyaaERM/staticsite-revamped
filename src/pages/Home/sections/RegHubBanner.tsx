/**
 * Aumyaa RegHub homepage announcement.
 *
 * Save as src/pages/Home/sections/RegHubBanner.tsx, then add:
 *   import { RegHubBanner } from './sections/RegHubBanner';
 *   <RegHubBanner />
 * to src/pages/Home/index.tsx, for example just after <HeroSectionHome />.
 * Self-contained: no additional packages, images, or CSS files are required.
 */

const styles = `
  .aumyaa-reghub-section {
    padding: 48px 24px;
    background: #fff;
    color: #171717;
  }
  .aumyaa-reghub-link,
  .aumyaa-reghub-link:visited,
  .aumyaa-reghub-link:hover {
    color: #fff;
    text-decoration: none;
  }
  .aumyaa-reghub-link {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(280px, .8fr);
    align-items: center;
    gap: 48px;
    max-width: 1280px;
    margin: 0 auto;
    padding: 52px 56px;
    overflow: hidden;
    border: 1px solid #333;
    border-radius: 16px;
    background: #171717;
    isolation: isolate;
    transition: border-color 180ms ease;
  }
  .aumyaa-reghub-link:hover { border-color: #fcd421; }
  .aumyaa-reghub-link:focus-visible {
    outline: 3px solid #a07d00;
    outline-offset: 5px;
  }
  .aumyaa-reghub-copy { position: relative; z-index: 1; }
  .aumyaa-reghub-eyebrow {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin: 0 0 20px;
    color: #fcd421;
    font-size: 13px;
    font-weight: 750;
    letter-spacing: .09em;
    line-height: 1.4;
    text-transform: uppercase;
  }
  .aumyaa-reghub-eyebrow::before {
    content: '';
    width: 28px;
    height: 2px;
    background: #fcd421;
  }
  .aumyaa-reghub-title {
    max-width: 660px;
    margin: 0;
    color: #fff;
    font-family: 'Days One', sans-serif;
    font-size: clamp(30px, 3.3vw, 46px);
    font-weight: 700;
    line-height: 1.17;
    letter-spacing: -.025em;
  }
  .aumyaa-reghub-title span { color: #fcd421; }
  .aumyaa-reghub-description {
    max-width: 560px;
    margin: 18px 0 0;
    color: #e5e5e5;
    font-size: 16px;
    line-height: 1.65;
  }
  .aumyaa-reghub-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    min-height: 48px;
    margin-top: 28px;
    padding: 12px 18px;
    border-radius: 8px;
    background: #fcd421;
    color: #171717;
    font-size: 15px;
    font-weight: 750;
    line-height: 1.2;
  }
  .aumyaa-reghub-cta svg { transition: transform 180ms ease; }
  .aumyaa-reghub-link:hover .aumyaa-reghub-cta svg { transform: translateX(4px); }
  .aumyaa-reghub-panel {
    position: relative;
    z-index: 1;
    padding: 24px;
    border: 1px solid #4b4b49;
    border-radius: 12px;
    background: #232323;
  }
  .aumyaa-reghub-panel-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 8px;
    padding-bottom: 16px;
    border-bottom: 1px solid #484848;
  }
  .aumyaa-reghub-panel-heading p { margin: 0; }
  .aumyaa-reghub-panel-title {
    color: #fff;
    font-size: 17px;
    font-weight: 750;
    line-height: 1.3;
  }
  .aumyaa-reghub-panel-label {
    color: #fcd421;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: .06em;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .aumyaa-reghub-list { list-style: none; padding: 0; margin: 0; }
  .aumyaa-reghub-list li {
    display: grid;
    grid-template-columns: 38px minmax(0, 1fr);
    align-items: center;
    gap: 14px;
    padding: 14px 0;
  }
  .aumyaa-reghub-list li + li { border-top: 1px solid #3b3b3b; }
  .aumyaa-reghub-icon {
    display: grid;
    width: 38px;
    height: 38px;
    place-items: center;
    border: 1px solid #665a21;
    border-radius: 8px;
    background: #3b351d;
    color: #fcd421;
  }
  .aumyaa-reghub-item-title {
    display: block;
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    line-height: 1.4;
  }
  .aumyaa-reghub-item-detail {
    display: block;
    margin-top: 2px;
    color: #ccc;
    font-size: 14px;
    line-height: 1.4;
  }
  @media (max-width: 800px) {
    .aumyaa-reghub-link { grid-template-columns: 1fr; gap: 32px; padding: 36px; }
  }
  @media (max-width: 480px) {
    .aumyaa-reghub-section { padding: 32px 16px; }
    .aumyaa-reghub-link { gap: 28px; padding: 28px 22px; border-radius: 12px; }
    .aumyaa-reghub-panel { padding: 20px 16px; }
    .aumyaa-reghub-title { font-size: 30px; }
    .aumyaa-reghub-description { line-height: 1.55; }
  }
  @media (prefers-reduced-motion: reduce) {
    .aumyaa-reghub-link, .aumyaa-reghub-cta svg { transition: none; }
  }
`;

export const RegHubBanner = () => (
  <section className="aumyaa-reghub-section" aria-label="Discover Aumyaa RegHub">
    <style>{styles}</style>
    <a className="aumyaa-reghub-link" href="https://reghub.aumyaa.com/">
      <div className="aumyaa-reghub-copy">
        <p className="aumyaa-reghub-eyebrow">Introducing Aumyaa RegHub</p>
        <h2 className="aumyaa-reghub-title">
          Smarter regulatory compliance <span>starts here.</span>
        </h2>
        <p className="aumyaa-reghub-description">
          Stay ahead of regulatory change with updates, practical checklists,
          and guidance from the Aumyaa team, all in one place.
        </p>
        <span className="aumyaa-reghub-cta">
          Explore RegHub
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>

      <div className="aumyaa-reghub-panel">
        <div className="aumyaa-reghub-panel-heading">
          <p className="aumyaa-reghub-panel-title">Regulatory intelligence</p>
          <p className="aumyaa-reghub-panel-label">One platform</p>
        </div>
        <ul className="aumyaa-reghub-list">
          <li>
            <span className="aumyaa-reghub-icon" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16v14H4zM8 9h8M8 13h8M8 17h4" /></svg>
            </span>
            <span><span className="aumyaa-reghub-item-title">Regulator updates</span><span className="aumyaa-reghub-item-detail">RBI, SEBI, MCA and more</span></span>
          </li>
          <li>
            <span className="aumyaa-reghub-icon" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5h10v15H5V5h2M9 3h6v4H9zM8 12l2 2 4-4M8 17h8" /></svg>
            </span>
            <span><span className="aumyaa-reghub-item-title">Compliance checklists</span><span className="aumyaa-reghub-item-detail">Practical guidance for your organisation</span></span>
          </li>
          <li>
            <span className="aumyaa-reghub-icon" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3zM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" /></svg>
            </span>
            <span><span className="aumyaa-reghub-item-title">AI compliance tools</span><span className="aumyaa-reghub-item-detail">Purpose-built for compliance teams</span></span>
          </li>
        </ul>
      </div>
    </a>
  </section>
);

export default RegHubBanner;

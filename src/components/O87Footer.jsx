import './O87Footer.css'
import o87Logo from '../assets/o87-footer-logo.webp'
import truegleLogo from '../assets/truegle-footer-logo.webp'

/* Official o87 footer — last element on EVERY route (rendered once in AppRoutes).
   Spec: o87enterprises-ai/o87-portfolio → o87-footer/DESIGN-NOTE.md. Do not reword or restyle;
   only theme colours (see O87Footer.css). */
export default function O87Footer() {
  return (
    <footer className="o87-footer" role="contentinfo" aria-label="o87 site credits">
      <div className="o87-footer__row">
        <div className="o87-footer__brand">
          <span>Property of</span>
          <a href="https://github.com/o87enterprises-ai" target="_blank" rel="noopener" aria-label="o87 on GitHub">
            <img src={o87Logo} alt="o87 logo" width="79" height="44" loading="lazy" />
          </a>
        </div>
        <div className="o87-footer__brand">
          <span>Sponsored by</span>
          <a href="https://truegle.info" target="_blank" rel="noopener" aria-label="Truegle search">
            <img src={truegleLogo} alt="Truegle logo" width="95" height="44" loading="lazy" />
          </a>
        </div>
      </div>
      <p className="o87-footer__book">
        Booking info:{' '}
        <a href="https://o87-portfolio.pages.dev" target="_blank" rel="noopener">o87-portfolio.pages.dev</a>
        {' · '}
        <a href="tel:+15416230460">541-623-0460</a>
      </p>
    </footer>
  )
}

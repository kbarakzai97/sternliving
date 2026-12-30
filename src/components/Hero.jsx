import HeroSlideshow from './HeroSlideshow'
import './Hero.css'

function Hero({
  header,
  slides,
  imagePriority,
  heading,
  subtext,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  onSecondaryCtaClick,
}) {
  return (
    <section className="hero" id="home">
      {header}
      <div className="hero__stage">
        <div className="hero__content">
          <h1 className="hero__heading">{heading}</h1>
          {subtext && <p className="hero__subtext">{subtext}</p>}
          <div className="hero__actions">
            <a href={ctaHref} className="hero__cta">
              {ctaLabel}
            </a>
            {secondaryCtaLabel && (
              <a
                href={secondaryCtaHref}
                onClick={onSecondaryCtaClick}
                className="hero__cta hero__cta--secondary"
              >
                {secondaryCtaLabel}
              </a>
            )}
          </div>
        </div>
        <HeroSlideshow slides={slides} firstImagePriority={imagePriority} />
      </div>
    </section>
  )
}

export default Hero

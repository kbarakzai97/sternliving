import banner768 from '../assets/banner-holiday-768.webp'
import banner960 from '../assets/banner-holiday-960.webp'
import banner1280 from '../assets/banner-holiday-1280.webp'
import banner1920 from '../assets/banner-holiday-1920.webp'
import banner2880 from '../assets/banner-holiday-2880.webp'
import './SeasonalBanner.css'

const ATTRIBUTION_URL =
  'https://www.magnific.com/free-vector/premium-golden-snowflakes-christmas-banner-design_21100126.htm#fromView=keyword&page=1&position=8&uuid=f7aab940-b7d3-4bd3-af3f-2c9d781d8423&track=ais_hybrid&query=Christmas+banner'

// Holiday banner shown above the home page hero. Remove <SeasonalBanner /> from App.jsx to hide it,
// and set imagePriority="high" on <Hero> there, since the hero photo then becomes the LCP image.
function SeasonalBanner() {
  return (
    <section className="seasonal-banner" aria-label="Holiday greeting">
      <img
        src={banner1920}
        srcSet={`${banner768} 768w, ${banner960} 960w, ${banner1280} 1280w, ${banner1920} 1920w, ${banner2880} 2880w`}
        sizes="100vw"
        width="1920"
        height="739"
        // The banner is the largest thing on screen at load (LCP), so fetch it first.
        fetchPriority="high"
        className="seasonal-banner__image"
        alt="Merry Christmas and Happy New Year, with gold snowflakes on a dark teal background"
      />
      <p className="seasonal-banner__credit">
        <a href={ATTRIBUTION_URL} target="_blank" rel="noopener noreferrer">
          Image by starline on Magnific
        </a>
      </p>
    </section>
  )
}

export default SeasonalBanner

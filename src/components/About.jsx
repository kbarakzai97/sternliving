import storyImg from '../assets/about-garden.webp'
import storyImgSmall from '../assets/about-garden-800.webp'
import philosophyImg from '../assets/about-companionship.webp'
import philosophyImgSmall from '../assets/about-companionship-800.webp'
import CheckIcon from './CheckIcon'
import './About.css'

const beliefs = [
  'Care should be personal, not transactional.',
  'Seniors deserve dignity, safety, and respect.',
  'Smaller environments create stronger relationships.',
  'Families deserve transparency and peace of mind.',
]

const highlights = [
  { value: '7', label: 'Residents per home' },
  { value: '15+', label: 'Years in senior care' },
]

function About() {
  return (
    <section className="about" id="about">
      <div className="about__story">
        <img
          loading="lazy"
          src={storyImg}
          srcSet={`${storyImgSmall} 800w, ${storyImg} 1160w`}
          sizes="(max-width: 900px) 100vw, 620px"
          className="about__image"
          alt="Caregiver pushing a senior woman in a wheelchair across a sunny lawn"
        />

        <div className="about__text">
          <p className="about__eyebrow">About Us</p>
          <h2 className="about__title">
            A Home-Like Alternative to Traditional Senior Living
          </h2>
          <p>
            Stern Life Assisted Living was founded with a simple but powerful
            vision: to provide seniors with compassionate, personalized care in
            a comfortable residential setting — not a large institutional
            facility.
          </p>
          <p>
            After years of experience working across every level of senior care
            — from large corporate campuses to mid-sized communities and small
            homes — our leadership recognized that something was missing in
            traditional assisted living models. Too often, residents became
            numbers instead of individuals. Stern Life was created to be
            different.
          </p>
          <dl className="about__highlights">
            {highlights.map(({ value, label }) => (
              <div className="about__highlight" key={label}>
                <dt>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="about__philosophy">
        <div className="about__text">
          <p>
            At Stern Life Assisted Living, we provide compassionate,
            personalized care in a safe and welcoming environment where
            residents can feel comfortable, supported, and at home. We believe:
          </p>
          <ul className="about__beliefs">
            {beliefs.map((belief) => (
              <li key={belief}>
                <CheckIcon />
                <span>{belief}</span>
              </li>
            ))}
          </ul>
          <p className="about__note">
            With only a limited number of residents in each home, we are able to
            provide higher staff attention, individualized care plans, and a
            true sense of belonging.
          </p>
        </div>
        <img
          loading="lazy"
          src={philosophyImg}
          srcSet={`${philosophyImgSmall} 800w, ${philosophyImg} 1160w`}
          sizes="(max-width: 900px) 100vw, 620px"
          className="about__image about__image--philosophy"
          alt="Caregiver holding hands with a laughing senior woman in an armchair"
        />
      </div>
    </section>
  )
}

export default About

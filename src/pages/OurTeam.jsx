import philosophyImg from '../assets/team-philosophy-hands.webp'
import philosophyImgSmall from '../assets/team-philosophy-hands-800.webp'
import rebeccaImg from '../assets/rebecca.webp'
import rebeccaImgSmall from '../assets/rebecca-900.webp'
import CheckIcon from '../components/CheckIcon'
import knittingImg from '../assets/team-knitting.webp'
import knittingImgSmall from '../assets/team-knitting-800.webp'
import albumImg from '../assets/team-photo-album.webp'
import albumImgSmall from '../assets/team-photo-album-800.webp'
import './OurTeam.css'

const credentials = [
  { short: '15+', full: 'Years in Senior Care' },
  { short: 'BSN', full: 'Bachelor of Science in Nursing' },
  { short: 'CNA', full: 'Certified Nursing Assistant' },
  { short: 'CMT', full: 'Certified Medication Technician' },
]

const beliefs = [
  'Every resident has a unique story',
  'Care plans should be individualized',
  'Independence should be supported whenever possible',
  'Families should be active partners',
]

const teamPerks = [
  'Consistent caregivers',
  'Direct access to leadership',
  'Higher staff-to-resident attention',
  'Personalized communication',
]

function OurTeam() {
  return (
    <>
      <section className="team-hero">
        <h1 className="team-hero__heading">
          Compassionate Leadership.
          <br />
          Dedicated Care.
          <br />
          A True Home Environment.
        </h1>
        <p className="team-hero__text">
          At Stern Life Assisted Living, our team is the heart of everything we
          do. We are committed to providing safe, person-centered care in a
          warm, residential setting where every resident is treated like
          family.
        </p>
      </section>

      <section className="leader">
        <div className="leader__media">
          <img
            src={rebeccaImg}
            srcSet={`${rebeccaImgSmall} 900w, ${rebeccaImg} 1200w`}
            sizes="(max-width: 488px) calc(100vw - 48px), 440px"
            className="leader__photo"
            alt="Rebecca Yeboah, Assisted Living Manager at Stern Life"
          />
          <ul className="leader__credentials">
            {credentials.map(({ short, full }) => (
              <li className="leader__credential" key={short}>
                <strong>{short}</strong>
                <span>{full}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="leader__bio">
          <h2 className="leader__name">Rebecca Yeboah, BSN</h2>
          <p className="leader__role">Assisted Living Manager (ALM)</p>
          <p className="leader__lead">
            Rebecca Yeboah brings over 15 years of experience in the senior care
            industry to Stern Life Assisted Living. Throughout her career, she
            has worked across every level of senior living — from large
            institutional facilities to mid-sized communities and small
            residential homes.
          </p>
          <p>
            Her broad experience gave her firsthand insight into both the
            strengths and shortcomings of traditional senior care models. It
            was this experience that helped inspire the vision behind Stern
            Life: a more personalized, home-like environment where residents
            receive attentive, compassionate care in a setting that truly feels
            like family.
          </p>
          <p>
            Rebecca is a Certified Nursing Assistant (CNA), Certified Medication
            Technician (CMT), and holds a Bachelor of Science in Nursing (BSN).
            Her clinical background allows her to lead with both competence and
            compassion, ensuring that residents receive safe, high-quality care
            tailored to their individual needs.
          </p>
          <p>
            Known for her warm personality and welcoming smile, Rebecca creates
            an atmosphere where residents feel respected, valued, and
            understood.
          </p>
          <p className="leader__callout">
            Caring is not just her profession — it is her passion and calling.
          </p>
          <p>
            Under her leadership, Stern Life maintains a strong commitment to
            dignity, safety, and person-centered care.
          </p>
        </div>
      </section>

      <section className="philosophy">
        <div className="philosophy__media">
          <img
            loading="lazy"
            src={philosophyImg}
            srcSet={`${philosophyImgSmall} 800w, ${philosophyImg} 1160w`}
            sizes="(max-width: 768px) 100vw, 620px"
            className="philosophy__image"
            alt="Close-up of two older women holding hands"
          />
        </div>
        <div className="philosophy__text">
          <h2 className="philosophy__heading">Our Care Philosophy</h2>
          <ul className="philosophy__list">
            {beliefs.map((belief) => (
              <li className="philosophy__item" key={belief}>
                <CheckIcon className="philosophy__icon" />
                <span>{belief}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="team-info">
        <div className="team-info__row">
          <img
            loading="lazy"
            src={knittingImg}
            srcSet={`${knittingImgSmall} 800w, ${knittingImg} 1160w`}
            sizes="(max-width: 768px) 100vw, 470px"
            className="team-info__image"
            alt="Caregiver knitting and chatting with two smiling residents"
          />
          <div className="team-info__text">
            <h2 className="team-info__heading">A Small Team With a Big Heart</h2>
            <p>
              Unlike large corporate campuses where staff may rotate
              frequently, Stern Life operates small residential homes. This
              allows our team to build stronger, more meaningful relationships
              with residents and families.
            </p>
            <ul className="team-info__list">
              {teamPerks.map((perk) => (
                <li key={perk}>
                  <CheckIcon />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="team-info__row team-info__row--reverse">
          <img
            loading="lazy"
            src={albumImg}
            srcSet={`${albumImgSmall} 800w, ${albumImg} 1160w`}
            sizes="(max-width: 768px) 100vw, 470px"
            className="team-info__image"
            alt="Caregiver laughing with a senior man as they look through a photo album"
          />
          <div className="team-info__text">
            <h2 className="team-info__heading">
              Safety &amp; Professional Standards
            </h2>
            <p>
              Our team operates in compliance with Maryland Office of Health
              Care Quality (OHCQ) standards and follows strict medication,
              safety, and infection control protocols.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default OurTeam

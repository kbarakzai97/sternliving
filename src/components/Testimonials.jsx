import { useState } from 'react'
import './Testimonials.css'

const reviews = [
  {
    title: 'They Treat Residents Like Family',
    quote: [
      'Highly recommend! We have been extremely impressed with this assisted living home. The home is beautiful, the staff is kind and compassionate, and they truly treat the residents like family. They provide excellent care and go above and beyond to make everyone feel comfortable and valued. We couldn’t have asked for a better place for our grandmother, and we have complete peace of mind knowing she is so well cared for.',
    ],
    initials: 'B.O',
  },
  {
    title: 'Compassionate Dementia Care',
    quote: [
      'Stern Life has been such a valuable resource for my family in caring for our loved one with dementia. Becca and her team have demonstrated such compassion and flexibility as we have navigated this very difficult chapter. The staff treat my family member like one of their own family members. Their experience is second to none, and I sincerely value their knowledge and communication. I could not have asked for better partners during this time. I am so thankful every day for each and every one of them.',
      'Also, the house is immaculate. Everyone who visits has remarked to me how clean and peaceful the home is. I am able to rest easy at night because I know that my family member is safe and in good hands, and I know that if anything should arise, they will keep me in the loop.',
      'I would highly recommend Stern Life to my family and friends.',
    ],
    initials: 'A.P',
  },
  {
    title: 'A Dramatic Improvement',
    quote: [
      'I cannot say enough wonderful things about this assisted living facility and the incredible staff who work there. From the moment my grandmother arrived, I saw a dramatic improvement in her health, happiness, and overall well-being. It clear that the staff truly care about my grandmother and go above and beyond to ensure she receives the highest quality care possible. The home itself is beautiful, warm, and welcoming, creating a comfortable environment that genuinely feels like home. It is clear that everyone who works at stern life is dedicated, compassionate, and exceptionally hardworking. Knowing my grandmother is safe, cared for, and treated with dignity has given our family tremendous peace of mind. We are beyond grateful for everything they have done for her. Thank you to Becky and her team!',
    ],
    initials: 'S.K',
  },
  {
    title: 'Exceptional Care and Compassion',
    quote: [
      'I would like to sincerely thank Stern Life for the exceptional care and compassion they showed to my uncle. The staff were professional, attentive, and truly treated him with dignity and kindness. It gave our family great peace of mind knowing he was in such capable and caring hands.',
    ],
    initials: 'N.E',
  },
  {
    title: 'From a Grateful Family',
    quote: [
      'We are so grateful to the wonderful team at Stern Life. They take excellent care of our mother, meet all her needs with compassion, and understand her in a way that brings us peace.',
    ],
    initials: 'K.H',
  },
  {
    title: 'High Recommendation',
    quote: [
      'Do you have a family member who can no longer live on their own? Stern Life has provided my brother with a lovely home environment in a neighborhood setting and 24/7 care. Professional services such as medication dispensing which is handled by a trained technician, and keeping my brother clean both in body and his clothing/bedding.',
      'The home environment is upbeat, designed for wheelchair & walker access, kept clean and is well managed.',
      'I’m able to sleep at night knowing he is well cared for, which is why I am recommending Stern Life for your family.',
    ],
    initials: 'P.S',
  },
  {
    title: 'We Do It From Our Hearts',
    quote: [
      'Rebecca and John have been so helpful in caring for my father! They have put my mind at ease showing concern, and patience with his wellbeing! I would definitely recommend Stern Life Inc.',
    ],
    initials: 'C.D',
  },
]

function Testimonials() {
  const [current, setCurrent] = useState(0)
  const { title, quote, initials } = reviews[current]

  const go = (step) =>
    setCurrent((i) => (i + step + reviews.length) % reviews.length)

  return (
    <section className="testimonials" id="testimonials">
      <header className="testimonials__header">
        <p className="testimonials__eyebrow">Hear From Families Like Yours</p>
        <h2 className="testimonials__heading">What Families Are Saying</h2>
      </header>

      <div className="testimonials__carousel">
        <button
          type="button"
          className="testimonials__arrow"
          onClick={() => go(-1)}
          aria-label="Previous review"
        >
          ‹
        </button>

        <article className="testimonial" key={current} aria-live="polite">
          <span className="testimonial__mark" aria-hidden="true">
            “
          </span>
          <h3 className="testimonial__title">{title}</h3>
          <blockquote className="testimonial__quote">
            {quote.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </blockquote>
          <footer className="testimonial__author">
            <span className="testimonial__avatar" aria-hidden="true">
              {initials.replace('.', '')}
            </span>
            <span>
              <strong>{initials}</strong>
              <span className="testimonial__role">Stern Life Family</span>
            </span>
          </footer>
        </article>

        <button
          type="button"
          className="testimonials__arrow"
          onClick={() => go(1)}
          aria-label="Next review"
        >
          ›
        </button>
      </div>

      <div className="testimonials__dots">
        {reviews.map((review, i) => (
          <button
            type="button"
            key={review.title}
            className={
              'testimonials__dot' +
              (i === current ? ' testimonials__dot--active' : '')
            }
            onClick={() => setCurrent(i)}
            aria-label={`Show review ${i + 1} of ${reviews.length}`}
            aria-current={i === current}
          />
        ))}
      </div>
    </section>
  )
}

export default Testimonials

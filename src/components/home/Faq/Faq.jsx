import { useState } from 'react'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import { FAQS } from '../../../data/content'
import useReveal from '../../../hooks/useReveal'
import './Faq.css'

export default function Faq() {
  const [open, setOpen] = useState(0)
  const ref = useReveal()
  return (
    <section className="section">
      <div className="container faq reveal" ref={ref}>
        <SectionHeading title="Frequently Asked Questions" subtitle="Got questions? We have answers." />
        {FAQS.map((f, i) => (
          <div className={`faq__item ${open === i ? 'is-open' : ''}`} key={f.q}>
            <button className="faq__q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              {f.q}<span className="faq__icon" />
            </button>
            <div className="faq__a"><p>{f.a}</p></div>
          </div>
        ))}
      </div>
    </section>
  )
}

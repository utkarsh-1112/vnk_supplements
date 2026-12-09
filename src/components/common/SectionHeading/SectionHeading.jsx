import './SectionHeading.css'

export default function SectionHeading({ title, subtitle, light }) {
  return (
    <div className={`sh ${light ? 'sh--light' : ''}`}>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}

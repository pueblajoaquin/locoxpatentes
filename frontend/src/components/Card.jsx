// surface card with the yellow section title
export default function Card ({ title, as: Heading = 'h2', id, className = '', children }) {
  return (
    <section id={id} className={`card ${className}`.trim()}>
      {title && <Heading className='label'>{title}</Heading>}
      {children}
    </section>
  )
}

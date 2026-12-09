// variants: primary (yellow), outline (bordered), danger (red); renders a link when given `href`
export default function Button ({ variant = 'primary', href, className = '', type = 'button', ...props }) {
  const classes = ['button', variant !== 'primary' && variant, className].filter(Boolean).join(' ')
  if (href) return <a href={href} className={classes} {...props} />
  return <button type={type} className={classes} {...props} />
}

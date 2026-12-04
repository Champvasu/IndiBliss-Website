export default function Button({ href, variant = 'primary', children, ...props }) {
  const className = `button button--${variant}`
  return href ? <a className={className} href={href} {...props}>{children}</a> : <button className={className} type="button" {...props}>{children}</button>
}

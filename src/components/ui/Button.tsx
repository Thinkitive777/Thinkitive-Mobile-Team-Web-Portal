import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './Button.module.css'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface BaseProps {
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
}

interface ButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> {
  to?: undefined
}

interface LinkProps extends BaseProps {
  /** When provided, renders a react-router Link styled as a button. */
  to: string
}

function classes(variant: Variant, size: Size, className?: string) {
  return [styles.btn, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ')
}

export default function Button(props: ButtonProps | LinkProps) {
  const { variant = 'primary', size = 'md', className, children } = props

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes(variant, size, className)}>
        {children}
      </Link>
    )
  }

  const { variant: _v, size: _s, className: _c, ...rest } = props as ButtonProps
  return (
    <button className={classes(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}

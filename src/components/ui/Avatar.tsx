import { initials } from '../../utils/format'
import styles from './Avatar.module.css'

interface Props {
  name: string
  size?: number
}

/** A circular initials avatar. Background hue is derived from the name. */
export default function Avatar({ name, size = 32 }: Props) {
  let sum = 0
  for (let i = 0; i < name.length; i++) sum += name.charCodeAt(i)
  const hue = sum % 360
  return (
    <span
      className={styles.avatar}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        background: `hsl(${hue}, 42%, 92%)`,
        color: `hsl(${hue}, 45%, 38%)`,
      }}
      aria-hidden
    >
      {initials(name)}
    </span>
  )
}

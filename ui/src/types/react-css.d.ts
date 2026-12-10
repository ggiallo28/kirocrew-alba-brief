// CSS custom properties (style={{ '--c': color }}) are valid in a React style object.
import 'react'

declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined
  }
}

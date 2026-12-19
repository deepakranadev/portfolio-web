/** Which way the line grows. `inward` and `outward` are vertical, in two halves. */
export type ConnectorFlow = "right" | "down" | "up" | "inward" | "outward"

export interface ConnectorProps {
  flow: ConnectorFlow
  /** When it draws: lower steps first, equal steps together. */
  step: number
  /** The accent line is twice as thick. */
  weight?: 1 | 2
  /** Position, size and colour. The line fills this box. */
  className: string
}

export interface ConnectorSegment {
  x1: string
  y1: string
  x2: string
  y2: string
}

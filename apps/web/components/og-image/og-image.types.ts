export interface OgImageProps {
  name: string
  headline: string
  /** Pixels. Short headlines, such as a project name, can be larger. */
  headlineSize: number
  body: string
  /** Set in mono at the top right, such as a project year. */
  detail?: string
}

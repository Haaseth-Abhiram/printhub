export interface LoaderExit {
  id: number
  name: string
  desc: string
  /** How long (ms) the exit animation runs before the loader is removed. */
  ms: number
}

export const loaderExits: LoaderExit[] = [
  {
    id: 1,
    name: 'Soft fade',
    desc: 'The loader simply dissolves into the site. Clean and quiet.',
    ms: 800,
  },
  {
    id: 2,
    name: 'Zoom through',
    desc: 'The logo grows past the screen as you dive into the site.',
    ms: 1000,
  },
  {
    id: 3,
    name: 'Iris open',
    desc: 'A circular opening grows from the centre and reveals the site.',
    ms: 1200,
  },
  {
    id: 4,
    name: 'Blur dissolve',
    desc: 'The loader blurs, drifts and melts away. Soft and modern.',
    ms: 900,
  },
  {
    id: 5,
    name: 'Gold bloom',
    desc: 'A burst of gold spreads from the centre, then fades to the site.',
    ms: 1300,
  },
  {
    id: 6,
    name: 'Soft rise',
    desc: 'The logo floats up and fades first, then the background dissolves.',
    ms: 1100,
  },
]

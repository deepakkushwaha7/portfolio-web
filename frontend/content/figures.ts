/**
 * Illustrations that articles can place between paragraphs. In Markdown, write
 * on its own line, with a blank line above and below:
 *
 *   <figure data-figure="road"></figure>
 *
 * The label is the screen-reader description and the text used in llms-full.txt.
 * Components live in components/ArticleFigures.tsx. An unknown name fails the build.
 */
export const FIGURES = {
  'cost-shift': {
    label:
      'Two bars compare the cost of a product before and with AI agents. The build segment shrinks to a sliver; validation, distribution and scale stay the same size.',
    caption: 'What got cheap is the build. Validation, distribution and scale did not move. Illustrative, not to scale.',
  },
  road: {
    label:
      'A road with five stations: Build, which got cheap, then Validation, Distribution and Scale, which cost the same as before, and finally Product.',
    caption: 'The road after the build: three stations, and none of them got cheaper.',
  },
  'five-of-95': {
    label: 'A grid of 95 dots, one per team. Ninety fade out; five remain lit.',
    caption: 'Out of 95 teams, about 5 still here in three years. My estimate from what I have seen, not a statistic.',
  },
  funnel: {
    label:
      'Two panels. Before: a narrow build gate stops most ideas, and one becomes a product. Now: a wide build gate lets almost every idea through, and the product gate is as narrow as before, so still one becomes a product.',
    caption: 'The build no longer filters anyone out. Far more teams reach the road, and the road is as long as it ever was. Schematic.',
  },
  years: {
    label:
      'A timeline. A short first segment marks the first version, when the demo works. A long segment covering three years fills with feedback, fixes and releases.',
    caption: 'The first version proves it can be built. The next years of feedback, fixes and releases decide whether it deserves to exist.',
  },
} as const

export type FigureName = keyof typeof FIGURES

/** Matches a figure marker in Markdown or in the rendered HTML. */
export const FIGURE_MARKER = /<figure data-figure="([a-z0-9-]+)"><\/figure>/g

export function isFigureName(name: string): name is FigureName {
  return Object.prototype.hasOwnProperty.call(FIGURES, name)
}

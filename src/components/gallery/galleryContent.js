const assetBase = import.meta.env.BASE_URL + 'photographs/'

const frames = [
  {
    id: 'snow-peaks',
    title: 'Snow peaks above the trees',
    alt: 'Snow-covered peaks under a blue sky, with a steep forested slope in the foreground',
    note: 'The forested slope cuts diagonally across the frame and leads the eye up to the snow.',
  },
  {
    id: 'morning-across-the-valley',
    title: 'Morning across the valley',
    alt: 'Warm light falling across a valley below distant snowy peaks, with dark roofs in the foreground',
    note: 'A band of warm light separates the far hills from the shadowed rooftops.',
  },
  {
    id: 'clouds-in-the-valley',
    title: 'Clouds in the valley',
    alt: 'Low clouds winding between dark hills beneath a grey sky, beyond a green roof',
    note: 'Clouds settle in the low ground, making the curves of the valley easier to see.',
  },
  {
    id: 'blue-ridges',
    title: 'Blue ridges',
    alt: 'Overlapping blue mountain ridges, faint snow on the skyline, and trees in deep shadow',
    note: 'Each ridge is a little lighter than the one in front of it. That difference gives the frame its depth.',
  },
  {
    id: 'last-light',
    title: 'Last light',
    alt: 'An amber horizon above layers of dark hills at dusk',
    note: 'The amber sky draws a thin line between the silhouettes of the hills and the fading blue above.',
  },
  {
    id: 'moon-over-the-valley',
    title: 'Moon over the valley',
    alt: 'A bright moon above a faint ridge and scattered lights in the dark valley',
    note: 'A few lights below the moon give the dark foreground a sense of scale.',
    width: 1260,
    height: 1680,
  },
]

export const photos = frames.map(({ id, width = 1680, height = 1260, ...details }) => {
  const src = assetBase + id + '.webp'
  const thumbnail = assetBase + id + '-small.webp'

  return {
    ...details,
    id,
    src,
    srcSet: `${thumbnail} 720w, ${src} ${width}w`,
    width,
    height,
  }
})

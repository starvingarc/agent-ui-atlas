export const escapeHTML = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

export function imageSample(asset, detail) {
  return `<img ${detail ? '' : 'loading="lazy"'} class="${asset.startsWith('atlas-') ? 'wide' : ''}" src="samples/${asset}.webp" alt="">`
}

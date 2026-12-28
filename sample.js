// Fixed illustrative baseline, never sent to analytics or counted as measured visits.
const sample = {
  countries: {
    China: 3286, 'United States of America': 2452, Germany: 762, 'United Kingdom': 680,
    Canada: 558, Japan: 484, Australia: 424, Netherlands: 381, France: 330, India: 291,
    'South Korea': 261, Spain: 238, Italy: 215, Switzerland: 181, Brazil: 153,
    Thailand: 143, Sweden: 132, 'New Zealand': 102, Belgium: 92, Malaysia: 86,
    Turkey: 83, Poland: 74, Portugal: 68, 'South Africa': 64, Mexico: 55, Norway: 51,
    Egypt: 48, Indonesia: 47, Finland: 44, Vietnam: 39, Peru: 33, Austria: 32,
    Argentina: 30, 'United Arab Emirates': 25, Greece: 22, Chile: 19, Kenya: 14, Nepal: 11
  },
  essays: {bird: 1548, camouflage: 962, rain: 633, farewell: 484}
}

function glyph(name, size=16) {
  return `<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${siteIcons[name]}</svg>`
}

// The only time ranges the dashboard asks for (webapp get-range-options.js).
// Ranges arrive from public API actions, so anything else is rejected before
// it can reach a query.
const RANGES = [
  '3 Hours',
  '6 Hours',
  '12 Hours',
  '1 Day',
  '2 Days',
  '4 Days',
  '7 Days',
  '14 Days',
  '1 Month',
  '2 Months',
  '3 Months',
  '6 Months',
  '1 Year'
]

const assertRange = (range) => {
  if (!RANGES.includes(range)) throw new Error('Invalid range')

  return range
}

module.exports = { RANGES, assertRange }

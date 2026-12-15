// Turns a saved address into display lines. Works for older addresses that have fewer fields.
//   ["a-20, khushahal nagar", "Near jiya icecream factory", "Varanasi, Uttar Pradesh - 221007"]
export const addressLines = (a) =>
  [
    [a.line1, a.area].filter(Boolean).join(', '),
    a.landmark ? `Near ${a.landmark}` : '',
    [[a.city, a.state].filter(Boolean).join(', '), a.pincode].filter(Boolean).join(' - '),
  ].filter(Boolean)
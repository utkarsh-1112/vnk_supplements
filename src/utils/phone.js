// "0501234567" + "+971"  ->  "+971501234567"
export const toE164 = (countryCode, number) => `${countryCode}${number.replace(/\D/g, '').replace(/^0+/, '')}`

// 7 to 12 digits once the leading zero is removed
export const isValidPhone = (number) => {
  const digits = number.replace(/\D/g, '').replace(/^0+/, '')
  return digits.length >= 7 && digits.length <= 12
}
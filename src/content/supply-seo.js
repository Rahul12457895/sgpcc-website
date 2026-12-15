export const india = {'@type': 'Country', name: 'India'}

export function supplyDescription(intro) {
  return intro + ' We supply across India from branches in Bhiwadi (Rajasthan), Gurugram, Delhi NCR and Pune. Key regions include Rajasthan, Haryana, Delhi NCR, Uttar Pradesh, Maharashtra, Gujarat, Madhya Pradesh and Punjab.'
}

export function productOffer(siteUrl, href) {
  return {
    '@type': 'Offer',
    url: siteUrl + href,
    seller: {'@id': siteUrl + '/#business'},
    areaServed: india,
  }
}

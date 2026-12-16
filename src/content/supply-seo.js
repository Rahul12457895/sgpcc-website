export const india = {'@type': 'Country', name: 'India'}

export function supplyDescription(intro) {
  return intro + ' Contact SGPCC in Bhiwadi for project supply across India.'
}

export function productOffer(siteUrl, href) {
  return {
    '@type': 'Offer',
    url: siteUrl + href,
    seller: {'@id': siteUrl + '/#business'},
    areaServed: india,
  }
}

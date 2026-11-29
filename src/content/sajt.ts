// Uppgifter som används på flera ställen: sidhuvud, sidfot, kontaktsidan.

export const sajt = {
  namn: 'Brf Havstornet',
  ort: 'Rydebäck',
  adress: 'Rydebäcks Stationsgata 53',
  postadress: '257 34 Rydebäck',

  // Kontaktformuläret (Google Formulär) som även gamla sidan använde. Svaren
  // hamnar hos den som äger formuläret i Google — inte på någon server här,
  // så det fungerar oavsett var sidan ligger.
  kontaktformular: 'https://forms.gle/bgRw1X3cZsL49MKg7',

  instagram: 'https://www.instagram.com/havstornet/',
  youtube: 'https://www.youtube.com/@LasseSchiffer',

  kartaApple: 'https://maps.apple.com/?daddr=55.966252,12.782362',
  kartaGoogle: 'https://www.google.com/maps/dir/?api=1&destination=55.966252,12.782362',
  kartaInbaddning:
    'https://www.google.com/maps?q=Rydeb%C3%A4cks+Stationsgata+53,+257+34+Rydeb%C3%A4ck&output=embed',

  webmaster: 'Lasse Schiffer',
}

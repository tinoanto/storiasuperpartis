import type { Area, Certezza, Ruolo, Tema } from './schema'

export const NOMI_AREE: Record<Area, string> = {
  europa: 'Europa',
  'vicino-oriente-nord-africa': 'Vicino Oriente e Nord Africa',
  'africa-subsahariana': 'Africa subsahariana',
  'asia-centrale': 'Asia centrale',
  'asia-meridionale': 'Asia meridionale',
  'asia-orientale': 'Asia orientale',
  'asia-sudorientale': 'Asia sudorientale',
  'nord-america': 'Nord America',
  'mesoamerica-caraibi': 'Mesoamerica e Caraibi',
  'sud-america': 'Sud America',
  oceania: 'Oceania',
}
export const NOMI_TEMI: Record<Tema, string> = {
  guerre: 'Guerre', migrazioni: 'Migrazioni', religioni: 'Religioni', scienza: 'Scienza e tecnica',
  economia: 'Economia', epidemie: 'Epidemie', colonialismo: 'Colonialismo', diritti: 'Diritti',
}
export const NOMI_CERTEZZE: Record<Certezza, string> = {
  alto: 'Certezza alta', medio: 'Certezza media', basso: 'Certezza bassa', conteso: 'Conteso',
}
export const NOMI_FRASI = { citazione: 'Citazione', attribuita: 'Frase attribuita', sintesi: 'Sintesi nostra' }

export const NOMI_RUOLI: Record<Ruolo, string> = {
  vincitore: 'Vincitore', sconfitto: 'Sconfitto', vittima: 'Vittima', responsabile: 'Responsabile',
  terzo: 'Terza parte', osservatore: 'Osservatore', protagonista: 'Protagonista',
}

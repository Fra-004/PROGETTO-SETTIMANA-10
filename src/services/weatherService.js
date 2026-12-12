
const BASE_URL = 'https://api.open-meteo.com/v1/forecast'
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'

// RICERCA CITTÀ

export const cercaCitta = async (nome) => {
  const url = `${GEO_URL}?name=${encodeURIComponent(nome)}&count=8&language=it&format=json`

  const risposta = await fetch(url)

  if (!risposta.ok) {
    throw new Error('Errore nella ricerca della città')
  }

  const dati = await risposta.json()

  return dati.results || []
}

// RECUPERO DATI METEO

export const recuperaMeteo = async (latitudine, longitudine, timezone) => {
  const parametri = new URLSearchParams({
    latitude: latitudine,
    longitude: longitudine,
    timezone: timezone || 'auto',
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'wind_speed_10m'
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'precipitation_probability_max'
    ].join(','),
    forecast_days: '6'
  })

  const risposta = await fetch(`${BASE_URL}?${parametri}`)

  if (!risposta.ok) {
    throw new Error('Errore nel recupero dei dati meteorologici')
  }

  return await risposta.json()
}


import { useEffect, useState } from 'react'

import Header from './components/Header'
import SearchBar from './components/SearchBar'
import CityNavigation from './components/CityNavigation'
import WeatherDashboard from './components/WeatherDashboard'
import WeatherSidebar from './components/WeatherSidebar'

import {
  cercaCitta,
  recuperaMeteo
} from './services/weatherService'

import './App.css'

const cittaPredefinite = [
  {
    name: 'Genova',
    latitude: 44.4056,
    longitude: 8.9463,
    country: 'Italia',
    admin1: 'Liguria'
  },
  {
    name: 'Milano',
    latitude: 45.4642,
    longitude: 9.19,
    country: 'Italia',
    admin1: 'Lombardia'
  },
  {
    name: 'Roma',
    latitude: 41.9028,
    longitude: 12.4964,
    country: 'Italia',
    admin1: 'Lazio'
  },
  {
    name: 'Napoli',
    latitude: 40.8518,
    longitude: 14.2681,
    country: 'Italia',
    admin1: 'Campania'
  }
]

function App() {

  const [city, setCity] = useState(cittaPredefinite[0])
  const [weather, setWeather] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [cittaPreferite, setCittaPreferite] = useState(() => {
    const salvate = localStorage.getItem('cittaPreferite')

    return salvate
      ? JSON.parse(salvate)
      : cittaPredefinite
  })

  const [risultatiRicerca, setRisultatiRicerca] = useState([])

  // TEMPERATURA E COLORE DELLA DASHBOARD

  const temperatura = weather?.current?.temperature_2m

  const classeTemperatura =
    temperatura >= 20
      ? 'sfondo-caldo'
      : temperatura >= 5
        ? 'sfondo-temperato'
        : 'sfondo-freddo'

  // GESTIONE PREFERITI

  const gestisciPreferito = (citta) => {

    const giaPresente = cittaPreferite.some(
      (preferita) =>
        preferita.name === citta.name &&
        preferita.latitude === citta.latitude
    )

    const aggiornate = giaPresente
      ? cittaPreferite.filter(
        (preferita) =>
          !(preferita.name === citta.name &&
            preferita.latitude === citta.latitude)
      )
      : [...cittaPreferite, citta]

    setCittaPreferite(aggiornate)

    localStorage.setItem(
      'cittaPreferite',
      JSON.stringify(aggiornate)
    )
  }

  // CONTROLLO SE UNA CITTÀ È PREFERITA

  const isFavorite = (citta) => {

    return cittaPreferite.some(
      (preferita) =>
        preferita.name === citta.name &&
        preferita.latitude === citta.latitude
    )

  }

  // RECUPERO METEO

  useEffect(() => {

    const caricaMeteo = async () => {

      try {
        setLoading(true)
        setError('')

        const dati = await recuperaMeteo(
          city.latitude,
          city.longitude
        )

        setWeather(dati)

      } catch (errore) {
        setError(errore.message)
      } finally {
        setLoading(false)
      }

    }

    caricaMeteo()

  }, [city])

  // RICERCA CITTÀ

  const gestisciRicerca = async (nome) => {

    try {
      setLoading(true)
      setError('')
      setRisultatiRicerca([])

      const risultati = await cercaCitta(nome)

      if (risultati.length === 0) {
        setError('Nessuna città trovata.')
        return
      }

      setRisultatiRicerca(risultati)

    } catch (errore) {
      setError(errore.message)
    } finally {
      setLoading(false)
    }

  }

  // SELEZIONE CITTÀ

  const selezionaCitta = (nuovaCitta) => {

    setCity(nuovaCitta)
    setRisultatiRicerca([])

  }

  return (

    <div className={`container-fluid p-0 ${classeTemperatura}`}>

      <div className="row g-0 min-vh-100">

        {/* DASHBOARD PRINCIPALE */}

        <div className={`col-12 col-lg-8 dashboard-main ${classeTemperatura}`}>

          <Header data={new Date()} />

          <div className="controls-area">

            <SearchBar
              onSearch={gestisciRicerca}
              loading={loading}
            />

            <CityNavigation
              cities={cittaPreferite}
              selectedCity={city}
              onSelect={selezionaCitta}
              onToggleFavorite={gestisciPreferito}
              isFavorite={isFavorite}
            />

          </div>

          {/* RISULTATI RICERCA */}

          {risultatiRicerca.length > 0 && (

            <div className="search-results">

              {risultatiRicerca.map((risultato) => (

                <button
                  key={risultato.id}
                  onClick={() => selezionaCitta(risultato)}
                >

                  <strong>{risultato.name}</strong>

                  <span>
                    {risultato.admin1 || risultato.country}
                    {' · '}
                    {risultato.country}
                  </span>

                </button>

              ))}

            </div>

          )}

          {/* ERRORI */}

          {error && (
            <div className="alert alert-danger mt-3">
              {error}
            </div>
          )}

          {/* CARICAMENTO */}

          {loading && (
            <div className="loading-message">

              <div className="spinner-border" role="status">
                <span className="visually-hidden">
                  Caricamento...
                </span>
              </div>

              <p>Caricamento dati meteorologici...</p>

            </div>
          )}

          {/* DASHBOARD METEO */}

          {!loading && weather && (
            <WeatherDashboard weather={weather} />
          )}

        </div>

        {/* SIDEBAR */}

        <div className={`col-12 col-lg-4 weather-sidebar-container ${classeTemperatura}`}>

          {!loading && weather && (

            <WeatherSidebar
              city={city}
              weather={weather}
              onToggleFavorite={gestisciPreferito}
              isFavorite={isFavorite(city)}
            />

          )}

          {loading && (

            <div className="weather-sidebar sidebar-loading">
              <p>Caricamento meteo...</p>
            </div>

          )}

        </div>

      </div>

    </div>

  )
}

export default App

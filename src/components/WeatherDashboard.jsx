
import {
  FiWind,
  FiCloudRain,
  FiThermometer,
  FiDroplet
} from 'react-icons/fi'

import WeatherCard from './WeatherCard'
import TemperatureChart from './TemperatureChart'

const WeatherDashboard = ({ weather }) => {

  const current = weather.current
  const probabilitaPioggia = weather.daily.precipitation_probability_max[0]

  return (
    <main className="weather-dashboard">

      <section className="weather-metrics">

        <div className="row g-3">

          <div className="col-12 col-sm-6">
            <WeatherCard
              title="Vento"
              value={current.wind_speed_10m}
              unit="km/h"
              icon={FiWind}
            />
          </div>

          <div className="col-12 col-sm-6">
            <WeatherCard
              title="Probabilità di pioggia"
              value={probabilitaPioggia ?? '--'}
              unit="%"
              icon={FiCloudRain}
            />
          </div>

          <div className="col-12 col-sm-6">
            <WeatherCard
              title="Temperatura"
              value={Math.round(current.temperature_2m)}
              unit="°C"
              icon={FiThermometer}
            />
          </div>

          <div className="col-12 col-sm-6">
            <WeatherCard
              title="Umidità"
              value={current.relative_humidity_2m}
              unit="%"
              icon={FiDroplet}
            />
          </div>

        </div>

      </section>

      <TemperatureChart data={weather.daily} />

      <section className="forecast-section">

        <h2>Previsioni dei prossimi giorni</h2>

        <div className="forecast-list">

          {weather.daily.time.slice(1).map((giorno, index) => {

            const temperaturaMax = Math.round(
              weather.daily.temperature_2m_max[index + 1]
            )

            const temperaturaMin = Math.round(
              weather.daily.temperature_2m_min[index + 1]
            )

            const codiceMeteo = weather.daily.weather_code[index + 1]

            return (
              <div className="forecast-item" key={giorno}>

                <span className="forecast-day">
                  {new Date(`${giorno}T12:00:00`).toLocaleDateString(
                    'it-IT',
                    { weekday: 'short', day: 'numeric' }
                  )}
                </span>

                <span className="forecast-icon">
                  {codiceMeteo === 0
                    ? '☀️'
                    : codiceMeteo >= 51
                      ? '🌧️'
                      : '☁️'}
                </span>

                <div className="forecast-temperatures">

                  <div className="forecast-max">
                    <span>MAX</span>
                    <strong>{temperaturaMax}°</strong>
                  </div>

                  <div className="forecast-min">
                    <span>MIN</span>
                    <strong>{temperaturaMin}°</strong>
                  </div>

                </div>

              </div>
            )
          })}

        </div>

      </section>

    </main>
  )
}

export default WeatherDashboard

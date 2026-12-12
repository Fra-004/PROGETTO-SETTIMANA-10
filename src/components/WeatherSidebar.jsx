
import {
    FiSunrise,
    FiSunset
} from 'react-icons/fi'

const WeatherSidebar = ({ city,
    weather,
    onToggleFavorite,
    isFavorite
}) => {

    const current = weather.current
    const daily = weather.daily

    const iconeMeteo = {
        0: '☀️',
        1: '🌤️',
        2: '⛅',
        3: '☁️',
        45: '🌫️',
        48: '🌫️',
        51: '🌦️',
        53: '🌦️',
        55: '🌧️',
        61: '🌧️',
        63: '🌧️',
        65: '🌧️',
        71: '🌨️',
        73: '🌨️',
        75: '❄️',
        80: '🌦️',
        81: '🌧️',
        82: '⛈️',
        95: '⛈️',
        96: '⛈️',
        99: '⛈️'
    }

    const descrizioni = {
        0: 'Sereno',
        1: 'Prevalentemente sereno',
        2: 'Parzialmente nuvoloso',
        3: 'Coperto',
        45: 'Nebbia',
        48: 'Nebbia',
        51: 'Pioviggine',
        53: 'Pioviggine',
        55: 'Pioviggine intensa',
        61: 'Pioggia debole',
        63: 'Pioggia moderata',
        65: 'Pioggia intensa',
        71: 'Neve debole',
        73: 'Neve moderata',
        75: 'Neve intensa',
        80: 'Rovesci deboli',
        81: 'Rovesci moderati',
        82: 'Rovesci intensi',
        95: 'Temporale',
        96: 'Temporale con grandine',
        99: 'Temporale intenso'
    }

    const temperatura = Math.round(current.temperature_2m)
    const codice = current.weather_code

    return (
        <aside className="weather-sidebar">

            <div className="city-info">
                <div className="d-flex align-items-center justify-content-between">
                    <h1>{city.name}</h1>

                    <button
                        className="favorite-button"
                        onClick={() => onToggleFavorite(city)}
                        aria-label={
                            isFavorite
                                ? 'Rimuovi dai preferiti'
                                : 'Aggiungi ai preferiti'
                        }
                    >
                        {isFavorite ? '★' : '☆'}
                    </button>
                </div>
                <p>{city.admin1 || city.country}</p>
                <span>{city.country}</span>
            </div>

            <div className="current-weather">

                <div className="weather-icon">
                    {iconeMeteo[codice] || '🌤️'}
                </div>

                <h3>{temperatura}°C</h3>

                <p>{descrizioni[codice] || 'Condizioni variabili'}</p>

                <span>
                    Percepita: {Math.round(current.apparent_temperature)}°C
                </span>

            </div>

            <section className="sun-section">

                <h3>Alba e tramonto</h3>

                <div className="sun-grid">

                    <div className="sun-card">
                        <FiSunrise size={26} />
                        <div>
                            <h4>Alba</h4>
                            <p>{new Date(daily.sunrise[0]).toLocaleTimeString(
                                'it-IT',
                                { hour: '2-digit', minute: '2-digit' }
                            )}</p>
                        </div>
                    </div>

                    <div className="sun-card">
                        <FiSunset size={26} />
                        <div>
                            <h4>Tramonto</h4>
                            <p>{new Date(daily.sunset[0]).toLocaleTimeString(
                                'it-IT',
                                { hour: '2-digit', minute: '2-digit' }
                            )}</p>
                        </div>
                    </div>

                </div>

                <div className="local-time">
                    <span>Ora locale</span>
                    <strong>
                        {new Intl.DateTimeFormat('it-IT', {
                            timeZone: weather.timezone,
                            hour: '2-digit',
                            minute: '2-digit'
                        }).format(new Date())}
                    </strong>
                </div>

            </section>

        </aside>
    )
}

export default WeatherSidebar

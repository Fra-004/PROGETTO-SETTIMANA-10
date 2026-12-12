
const WeatherCard = ({ title, value, unit, icon: Icon }) => {

  return (
    <article className="weather-card">
      <div className="weather-card-top">
        <h3>{title}</h3>
        <Icon size={25} />
      </div>

      <p className="weather-value">
        {value}
        <span>{unit}</span>
      </p>
    </article>
  )
}

export default WeatherCard

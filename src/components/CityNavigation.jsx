
function CityNavigation({ cities, selectedCity, onSelect, onToggleFavorite, isFavorite }) {

  return (
    <div className="city-navigation">

      {cities.map((city) => (

        <div
          key={`${city.name}-${city.latitude}`}
          className={`city-item ${
            selectedCity.name === city.name &&
            selectedCity.latitude === city.latitude
              ? 'active'
              : ''
          }`}
        >

          <button
            className="city-name"
            onClick={() => onSelect(city)}
          >
            {city.name}
          </button>

          <button
            className="favorite-button"
            onClick={() => onToggleFavorite(city)}
            aria-label="Aggiungi o rimuovi dai preferiti"
          >
            {isFavorite(city) ? '★' : '☆'}
          </button>

        </div>

      ))}

    </div>
  )
}

export default CityNavigation

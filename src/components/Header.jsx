
const Header = ({ data }) => {

  const dataCorrente = new Date(data)

  const mese = dataCorrente.toLocaleDateString('it-IT', {
    month: 'long',
    year: 'numeric'
  })

  const giorno = dataCorrente.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <header className="dashboard-header">
      <div>
        <h1>{mese}</h1>
        <p>{giorno}</p>
      </div>
    </header>
  )
}

export default Header

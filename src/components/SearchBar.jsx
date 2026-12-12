
import { useState } from 'react'
import { FiSearch } from 'react-icons/fi'

const SearchBar = ({ onSearch, loading }) => {

  const [ricerca, setRicerca] = useState('')

  const gestisciInvio = (e) => {
    e.preventDefault()

    if (ricerca.trim()) {
      onSearch(ricerca.trim())
      setRicerca('')
    }
  }

  return (
    <form className="search-box" onSubmit={gestisciInvio}>
      <FiSearch />

      <input
        type="search"
        placeholder="Cerca una città..."
        value={ricerca}
        onChange={(e) => setRicerca(e.target.value)}
      />

      <button type="submit" disabled={loading || !ricerca.trim()}>
        Cerca
      </button>
    </form>
  )
}

export default SearchBar

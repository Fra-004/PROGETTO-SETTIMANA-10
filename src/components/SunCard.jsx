
const SunCard = ({ title, time, icon: Icon }) => {

  return (
    <div className="sun-card">
      <div className="sun-icon">
        <Icon size={25} />
      </div>

      <div>
        <h4>{title}</h4>
        <p>{new Date(time).toLocaleTimeString('it-IT', {
          hour: '2-digit',
          minute: '2-digit'
        })}</p>
      </div>
    </div>
  )
}

export default SunCard

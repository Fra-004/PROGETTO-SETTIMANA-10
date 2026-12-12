
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts'

const TemperatureChart = ({ data }) => {

  const datiGrafico = data.time.map((giorno, index) => ({
    giorno: new Date(`${giorno}T12:00:00`).toLocaleDateString(
      'it-IT',
      { weekday: 'short', day: 'numeric' }
    ),
    massima: data.temperature_2m_max[index],
    minima: data.temperature_2m_min[index]
  }))

  return (
    <section className="temperature-chart">
      <div className="section-heading">
        <h2>Previsioni temperature</h2>
        <span>Prossimi giorni</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={datiGrafico}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="giorno" />

            <YAxis unit="°" />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="massima"
              stroke="#e49b59"
              fill="#f3d1ad"
              fillOpacity={0.45}
              name="Massima"
            />

            <Area
              type="monotone"
              dataKey="minima"
              stroke="#758da8"
              fill="#b9c9d8"
              fillOpacity={0.35}
              name="Minima"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default TemperatureChart

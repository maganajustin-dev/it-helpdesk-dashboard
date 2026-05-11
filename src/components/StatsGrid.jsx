function StatsGrid({
  totalTickets,
  openTickets,
  inProgressTickets,
  resolvedTickets,
}) {
  return (
    <section className="stats-grid">
      <div className="stat-card">
        <p>Total Tickets</p>
        <h2>{totalTickets}</h2>
      </div>

      <div className="stat-card">
        <p>Open</p>
        <h2>{openTickets}</h2>
      </div>

      <div className="stat-card">
        <p>In Progress</p>
        <h2>{inProgressTickets}</h2>
      </div>

      <div className="stat-card">
        <p>Resolved</p>
        <h2>{resolvedTickets}</h2>
      </div>
    </section>
  )
}

export default StatsGrid
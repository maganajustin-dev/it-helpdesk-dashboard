import TicketCard from './TicketCard'

function TicketList({
  filteredTickets,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  updateTicketStatus,
  deleteTicket,
  getSlaText,
}) {
  return (
    <section className="card">
      <div className="section-header">
        <div>
          <h2>Support Tickets</h2>
          <p>View and manage incoming help desk requests.</p>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder="Search tickets..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Tickets</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      <div className="ticket-list">
        {filteredTickets.length === 0 ? (
          <p className="empty-message">No tickets found.</p>
        ) : (
          filteredTickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              updateTicketStatus={updateTicketStatus}
              deleteTicket={deleteTicket}
              getSlaText={getSlaText}
            />
          ))
        )}
      </div>
    </section>
  )
}

export default TicketList
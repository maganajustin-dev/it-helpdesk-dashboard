function TicketCard({
  ticket,
  updateTicketStatus,
  deleteTicket,
  getSlaText,
}) {
  return (
    <div className="ticket-card">
      <div>
        <h3>{ticket.title}</h3>
        <p>Requested by: {ticket.requester}</p>
        <p className="ticket-date">Submitted: {ticket.submittedAt}</p>
        <p className="ticket-asset">
          Asset: {ticket.asset || 'Not assigned'}
        </p>
        <p className="ticket-description">{ticket.description}</p>
      </div>

      <div>
        <div className="ticket-details">
          <span>{ticket.category}</span>
          <span>{ticket.priority}</span>
          <span>{ticket.status}</span>
          <span className="sla-badge">SLA: {getSlaText(ticket.priority)}</span>
        </div>

        <div className="ticket-actions">
          <button onClick={() => updateTicketStatus(ticket.id, 'Open')}>
            Open
          </button>

          <button onClick={() => updateTicketStatus(ticket.id, 'In Progress')}>
            In Progress
          </button>

          <button onClick={() => updateTicketStatus(ticket.id, 'Resolved')}>
            Resolved
          </button>

          <button
            className="danger-button"
            onClick={() => deleteTicket(ticket.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default TicketCard
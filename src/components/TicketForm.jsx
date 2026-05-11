function TicketForm({ newTicket, setNewTicket, createTicket }) {
  return (
    <section className="card create-ticket-card">
      <h2>Create New Ticket</h2>
      <p className="form-description">
        Submit a new IT support request for the help desk queue.
      </p>

      <form className="ticket-form" onSubmit={createTicket}>
        <div className="form-group">
          <label>Ticket Title</label>
          <input
            type="text"
            placeholder="Example: Printer not working"
            value={newTicket.title}
            onChange={(event) =>
              setNewTicket({ ...newTicket, title: event.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Requester Name</label>
          <input
            type="text"
            placeholder="Example: Justin Magana"
            value={newTicket.requester}
            onChange={(event) =>
              setNewTicket({ ...newTicket, requester: event.target.value })
            }
          />
        </div>

        <div className="form-group description-group">
          <label>Description</label>
          <textarea
            placeholder="Briefly describe the issue..."
            value={newTicket.description}
            onChange={(event) =>
              setNewTicket({
                ...newTicket,
                description: event.target.value,
              })
            }
          />
        </div>

        <div className="form-group">
          <label>Affected Asset</label>
          <input
            type="text"
            placeholder="Example: Dell Laptop - HR-104"
            value={newTicket.asset}
            onChange={(event) =>
              setNewTicket({ ...newTicket, asset: event.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            value={newTicket.category}
            onChange={(event) =>
              setNewTicket({ ...newTicket, category: event.target.value })
            }
          >
            <option value="Hardware">Hardware</option>
            <option value="Network">Network</option>
            <option value="Account Access">Account Access</option>
            <option value="Software">Software</option>
          </select>
        </div>

        <div className="form-group">
          <label>Priority</label>
          <select
            value={newTicket.priority}
            onChange={(event) =>
              setNewTicket({ ...newTicket, priority: event.target.value })
            }
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <button className="primary-button" type="submit">
          Add Ticket
        </button>
      </form>
    </section>
  )
}

export default TicketForm
import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import TicketForm from './components/TicketForm'
import StatsGrid from './components/StatsGrid'
import TicketList from './components/TicketList'

const starterTickets = [
  {
    id: 1,
    title: 'Cannot connect to Wi-Fi',
    requester: 'Maria Lopez',
    description:
      'User reports that their laptop disconnects from the office Wi-Fi every few minutes.',
    asset: 'Dell Latitude 5420 - HR-104',
    category: 'Network',
    priority: 'High',
    status: 'Open',
    submittedAt: '2026-05-01',
  },
  {
    id: 2,
    title: 'Laptop running slow',
    requester: 'James Carter',
    description:
      'User says the laptop takes a long time to start and freezes when opening multiple apps.',
    asset: 'Lenovo ThinkPad T14 - FIN-221',
    category: 'Hardware',
    priority: 'Medium',
    status: 'In Progress',
    submittedAt: '2026-05-02',
  },
  {
    id: 3,
    title: 'Password reset needed',
    requester: 'Alyssa Nguyen',
    description:
      'User is unable to log in and needs help resetting their account password.',
    asset: 'Microsoft 365 Account',
    category: 'Account Access',
    priority: 'Low',
    status: 'Resolved',
    submittedAt: '2026-05-03',
  },
]

function App() {
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const [newTicket, setNewTicket] = useState({
    title: '',
    requester: '',
    description: '',
    asset: '',
    category: 'Hardware',
    priority: 'Low',
  })

  const [tickets, setTickets] = useState(() => {
    const savedTickets = localStorage.getItem('helpdeskTickets')

    if (savedTickets) {
      return JSON.parse(savedTickets)
    }

    return starterTickets
  })

  useEffect(() => {
    localStorage.setItem('helpdeskTickets', JSON.stringify(tickets))
  }, [tickets])

  const createTicket = (event) => {
    event.preventDefault()

    if (newTicket.title.trim() === '' || newTicket.requester.trim() === '') {
      alert('Please enter a ticket title and requester name.')
      return
    }

    const ticketToAdd = {
      id: Date.now(),
      title: newTicket.title,
      requester: newTicket.requester,
      description: newTicket.description,
      asset: newTicket.asset,
      category: newTicket.category,
      priority: newTicket.priority,
      status: 'Open',
      submittedAt: new Date().toLocaleDateString(),
    }

    setTickets([ticketToAdd, ...tickets])

    setNewTicket({
      title: '',
      requester: '',
      description: '',
      asset: '',
      category: 'Hardware',
      priority: 'Low',
    })
  }

  const updateTicketStatus = (ticketId, newStatus) => {
    const updatedTickets = tickets.map((ticket) => {
      if (ticket.id === ticketId) {
        return {
          ...ticket,
          status: newStatus,
        }
      }

      return ticket
    })

    setTickets(updatedTickets)
  }

  const deleteTicket = (ticketId) => {
    const confirmed = confirm('Are you sure you want to delete this ticket?')

    if (!confirmed) {
      return
    }

    const updatedTickets = tickets.filter((ticket) => ticket.id !== ticketId)

    setTickets(updatedTickets)
  }

  const getSlaText = (priority) => {
    if (priority === 'High') {
      return 'Due in 1 day'
    }

    if (priority === 'Medium') {
      return 'Due in 3 days'
    }

    return 'Due in 5 days'
  }

  const totalTickets = tickets.length
  const openTickets = tickets.filter((ticket) => ticket.status === 'Open').length
  const inProgressTickets = tickets.filter(
    (ticket) => ticket.status === 'In Progress'
  ).length
  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === 'Resolved'
  ).length

  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus =
      statusFilter === 'All' || ticket.status === statusFilter

    const matchesPriority =
      priorityFilter === 'All' || ticket.priority === priorityFilter

    const searchText = searchTerm.toLowerCase()

    const matchesSearch =
      ticket.title.toLowerCase().includes(searchText) ||
      ticket.requester.toLowerCase().includes(searchText) ||
      ticket.category.toLowerCase().includes(searchText) ||
      ticket.asset.toLowerCase().includes(searchText)

    return matchesStatus && matchesPriority && matchesSearch
  })

  return (
    <div className="app">
      <Header />

      <main className="main">
        <TicketForm
          newTicket={newTicket}
          setNewTicket={setNewTicket}
          createTicket={createTicket}
        />

        <StatsGrid
          totalTickets={totalTickets}
          openTickets={openTickets}
          inProgressTickets={inProgressTickets}
          resolvedTickets={resolvedTickets}
        />

        <TicketList
          filteredTickets={filteredTickets}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          updateTicketStatus={updateTicketStatus}
          deleteTicket={deleteTicket}
          getSlaText={getSlaText}
        />
      </main>
    </div>
  )
}

export default App
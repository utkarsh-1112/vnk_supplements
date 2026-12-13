import { Link } from 'react-router-dom'
import '../../components/common/Button/Button.css'
import './Orders.css'

// Backend: show the user's orders here once GET /orders is available.
export default function Orders() {
  return (
    <div className="container ord">
      <div className="page-title"><h1>My orders</h1><p>Track and review your orders.</p></div>
      <div className="ord__empty">
        <p>You have no orders yet.</p>
        <Link to="/collections/all" className="btn btn--primary">Start shopping</Link>
      </div>
    </div>
  )
}
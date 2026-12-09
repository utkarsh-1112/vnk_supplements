import { Link } from 'react-router-dom'
import '../../components/common/Button/Button.css'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="container nf">
      <h1>404</h1>
      <p>This page could not be found.</p>
      <Link to="/" className="btn btn--primary">Back to home</Link>
    </div>
  )
}

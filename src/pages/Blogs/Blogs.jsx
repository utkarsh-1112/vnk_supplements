import './Blogs.css'

// Backend: wire up GET /api/blogs when ready.
export default function Blogs() {
  return (
    <div className="container">
      <div className="page-title"><h1>News</h1><p>Wellness tips and company updates.</p></div>
      <p className="blogs__empty">No articles yet. Check back soon.</p>
    </div>
  )
}

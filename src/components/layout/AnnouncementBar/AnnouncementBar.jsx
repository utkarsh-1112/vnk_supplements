import { SITE } from '../../../data/site'
import './AnnouncementBar.css'

export default function AnnouncementBar() {
  return (
    <div className="ann">
      <div className="container ann__row">
        <p className="ann__msgs">{SITE.announcement.join('  |  ')}</p>
        <p className="ann__contact">
          <a href={SITE.whatsapp}>{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </div>
    </div>
  )
}

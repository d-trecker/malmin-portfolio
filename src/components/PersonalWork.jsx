import { projects } from '../data/projects'
import ProjectCards from './ProjectCards'
import './PersonalWork.css'

// Art pieces show up here once projects.js has entries with category: 'personal'
const pieces = projects.filter(p => p.category === 'personal')

const links = [
  {
    label: 'Online course',
    title: 'Concept Maximalism',
    text: 'My Coloso class on designing unique characters and outfits: 35 videos, over 20 hours.',
    cta: 'View the course',
    href: 'https://coloso.global/en/products/illustrator-elie-us',
  },
  {
    label: 'Shop',
    title: 'Rotten Pink',
    text: 'My own line of art prints, stickers, standees and makeup palettes.',
    cta: 'Visit the shop',
    href: 'https://www.rttnpnk.net',
  },
]

export default function PersonalWork() {
  return (
    <section className="grid-section personal" id="personal">
      <div className="grid-section__header">
        <span className="grid-section__label">Personal Work</span>
        <h2 className="grid-section__title">Illustration</h2>
      </div>
      {pieces.length > 0 && <ProjectCards projects={pieces} />}
      <div className="personal__links">
        {links.map(link => (
          <a key={link.href} className="personal__link" href={link.href} target="_blank" rel="noreferrer">
            <span className="grid-section__label">{link.label}</span>
            <h3 className="personal__link-title">{link.title}</h3>
            <p className="personal__link-text">{link.text}</p>
            <span className="personal__link-cta">{link.cta} &rarr;</span>
          </a>
        ))}
      </div>
    </section>
  )
}

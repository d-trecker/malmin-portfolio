import './Resume.css'

const PDF = 'resume/Eliana_Malmin_Resume.pdf'

const skills = [
  ['Primary Design Software', 'Adobe Illustrator, Adobe Photoshop, Clip Studio Paint'],
  ['Secondary Software', 'DaVinci Resolve, Acrobat, Live2D'],
  ['Apparel Design & Production', 'Apparel Graphic Design, Tech Packs & Sampling, Production Proofing, Print & Digital Product Mockups'],
  ['Graphic Design & Illustration', 'Typography, Digital Assets, Digital & Illustrative Output, Visual Storytelling'],
  ['Branding & Marketing', 'Brand Identity & Vision Alignment, Marketing Direction & Design, Community Engagement'],
  ['Collaboration & Workflow', 'Cross-Functional Department Collaboration (Slack, Teams, Discord), High-Output Time Management'],
]

const jobs = [
  {
    company: 'Jakroo Custom Apparel',
    place: 'Pleasanton, CA (Remote)',
    dates: '06/2016 – Present',
    role: 'Senior Graphic Designer',
    points: [
      'Translated client notes and specifications into one-of-a-kind sports apparel designs using Adobe Illustrator and Photoshop.',
      'Assigned to 5,496 customer and team accounts, completed 31,371 design-related requests total. 2026 YTD personal results: +7.1% task increase. Designs sold within 90 days +15.4% (3rd / 4th quarter 2026)',
      'Primary Designer assigned to multiple showcase collections: World Cup Sprint Champion Kikkan Randall’s Nordic Race Kit (2017), UHC Healthcare Cycling Team Kit (2017), Jakroo Racing p/b Chrome (2017), Women’s Composite (2024), Cycling Canada (2026), etc',
      'Engineered brand aligned 2D/3D assets, production ready layouts, and material corrections, for high volume clients & marketing campaigns leading to exceeding yearly goals and profitability consistently +25% sale increase in 1st quarter 2023.',
      'Converted sewing patterns to workable product templates on core product bestsellers: Echelon Race Suit, Fondo 2.0, Wing TriSuit, Cadence Bib Shorts, accounting for necessary cut, sew, and art margin bleed for Production Layouts Department.',
      'Cross Department efficiency discovery: collaborated with Beijing HQ to enhance pre-production processes in US/CAN (2019).',
      'Collaborated with Account Managers, Designers, and Factory to optimize talent and manage complex projects, in addition to peer and Master File review on orders exceeding $5k USD, ensuring production success.',
      'Mentored Junior Designers assigned to ProDesign department & provide additional training to alternative staff members - 12/15/26 successfully initiated the Marking Assistant in pre-production design requirements.',
    ],
  },
  {
    company: '3liemarie',
    place: 'Portland, OR',
    dates: '2019 – Present',
    role: 'Creative Director',
    points: [
      'Utilized online platforms and social media to showcase artistic process, generate interest & engagement among potential customers. Growing audience at a consistent rate by campaigning expertise (60k+ followers in 2026).',
      'Illustrated & developed unique products using various materials, tools, & techniques through sourcing manufacturers/suppliers.',
      'Consistently conduct market research and implement consumer feedback to identify trends, preferences, & opportunities for growth.',
      'Attending/Participating in Artist Alley convention scene (2022-present), artist for winter product line for Mochipan brand (2025)',
    ],
  },
]

const ext = { target: '_blank', rel: 'noreferrer' }

export default function Resume() {
  return (
    <main className="resume" id="resume">
      <header className="resume__header">
        <div>
          <h1 className="resume__name">Eliana Malmin</h1>
          <p className="resume__contact">
            <a href="mailto:elianamalmin@gmail.com">elianamalmin@gmail.com</a>
            <span>Portland, Oregon</span>
          </p>
        </div>
        <a className="resume__download" href={PDF} download>Download PDF</a>
      </header>

      <section className="resume__section">
        <h2>Professional Summary</h2>
        <p>
          Graphic designer &amp; illustrator with over 10 years of industry experience. Passionate
          about creating original designs that reflect the brand identity &amp; vision of clients that
          reach olympic-level achievements in US and Canada, while adapting to developing technologies
          &amp; enjoying lifelong learning! Added bonus: business owner who develops merchandise through
          market research and community analysis, reaching customers online and at in-person events
          nationwide through art. Recently, I completed the filming, directing, and creation of both
          class materials and student exercises for Coloso. I am currently growing my skills in my
          spare time by learning Live2D model rigging.
        </p>
      </section>

      <section className="resume__section">
        <h2>Portfolio &amp; Marketing</h2>
        <ul className="resume__list">
          <li><strong>Online Store:</strong> <a href="https://www.rttnpnk.net" {...ext}>rttnpnk.net</a></li>
          <li><strong>Instagram:</strong> <a href="https://instagram.com/3liemarie" {...ext}>instagram.com/3liemarie</a></li>
          <li>
            <strong>Course Creator &amp; Instructor, Coloso | 2025:</strong>{' '}
            <a href="https://coloso.global/en/products/illustrator-elie-us" {...ext}>coloso.global/en/products/illustrator-elie-us</a>
          </li>
          <li><strong>Exhibiting Artist, Doujima Exhibit, Singapore | May 9–10, 2026</strong></li>
        </ul>
      </section>

      <section className="resume__section">
        <h2>Technical Skills / Credentials</h2>
        <ul className="resume__list">
          {skills.map(([name, detail]) => (
            <li key={name}><strong>{name}:</strong> {detail}</li>
          ))}
        </ul>
      </section>

      <section className="resume__section">
        <h2>Work History</h2>
        {jobs.map(job => (
          <article className="resume__job" key={job.company}>
            <div className="resume__job-head">
              <h3>{job.company}</h3>
              <span>{job.dates}</span>
            </div>
            <p className="resume__job-role">{job.role} · {job.place}</p>
            <ul className="resume__points">
              {job.points.map(point => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </section>

      <section className="resume__section">
        <h2>Education and Certification</h2>
        <ul className="resume__list">
          <li><strong>B.A. Multimedia Design,</strong> DeVry University – Chicago, IL | 2013</li>
          <li><strong>A.S. Web Graphic Design,</strong> DeVry University – Chicago, IL | 2011</li>
        </ul>
        <p className="resume__refs">References available on request.</p>
      </section>
    </main>
  )
}

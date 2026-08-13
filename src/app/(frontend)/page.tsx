import { ArrowDown, ArrowRight, ArrowUpRight, Check, CircleArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { EnquiryForm } from '@/components/EnquiryForm'
import { getSiteContent } from '@/site/getSiteContent'

export const dynamic = 'force-dynamic'

const pillars = [
  {
    number: '01',
    title: 'Respect for the colony',
    text: 'Careful practices that put the health of bees and their habitat first.',
  },
  {
    number: '02',
    title: 'A honey with a home',
    text: 'Natural flavour shaped by the rich, varied forage around Doroto Village.',
  },
  {
    number: '03',
    title: 'Conservation in practice',
    text: 'A business model that makes a flourishing landscape part of the value created.',
  },
]

export default async function HomePage() {
  const site = await getSiteContent()
  const whatsappURL = `https://wa.me/${site.contact.whatsAppNumber}?text=${encodeURIComponent('Hello Nyukimali, I would like to make an enquiry.')}`

  return (
    <div className="nyukimali-page">
      <section className="hero">
        <Image
          alt="A Nyukimali beehive in the Itigi Thicket"
          className="hero__image"
          fill
          priority
          sizes="100vw"
          src="/images/DSC02990.JPG"
        />
        <div className="hero__wash" />
        <div className="hero__content shell">
          <p className="hero__eyebrow"><span /> {site.hero.eyebrow}</p>
          <h1>{site.hero.title}</h1>
          <p className="hero__lede">{site.hero.description}</p>
          <div className="hero__actions">
            <Link className="button button-honey" href="/honey">Discover our honey <ArrowRight size={18} /></Link>
            <Link className="button button-ghost" href="/experiences">Plan a visit <ArrowUpRight size={18} /></Link>
          </div>
        </div>
        <a aria-label="Scroll to the introduction" className="hero__scroll" href="#our-story"><ArrowDown size={19} /></a>
      </section>

      <section className="intro section shell" id="our-story">
        <div className="section-label">Our story</div>
        <div className="intro__copy">
          <p className="intro__overline">From the rare Itigi Thicket</p>
          <h2>Good honey begins with a living landscape.</h2>
          <p>
            Nyukimali Honey &amp; Apiaries is rooted in Doroto Village, Singida. We are building a natural honey enterprise that values its place: the bees, the thicket, the people who know the land, and everyone invited to experience it with care.
          </p>
          <Link className="text-link" href="/conservation">Why the habitat matters <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="pillars" aria-label="Nyukimali principles">
        <div className="shell pillars__grid">
          {pillars.map((pillar) => (
            <article className="pillar" key={pillar.number}>
              <span>{pillar.number}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="honey section shell" id="honey">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Pure natural honey</p>
            <h2>Made with patience.<br />Shared with purpose.</h2>
          </div>
          <p className="section-heading__note">Our launch collection is intentionally focused. Ask us about availability, sizes and local delivery.</p>
        </div>
        <div className="product-grid">
          {site.products.map((product, index) => (
            <article className="product-card" key={product.name}>
              <div className={`product-card__art product-card__art--${index % 3}${product.imageUrl ? '' : ' product-card__art--placeholder'}`}>
                {product.imageUrl ? (
                  <Image alt={product.name} fill sizes="(max-width: 850px) 100vw, 33vw" src={product.imageUrl} />
                ) : (
                  <p className="product-card__image-notice">Product photograph coming soon.</p>
                )}
              </div>
              <div className="product-card__content">
                <p className="availability"><Check size={14} /> {product.availability}</p>
                <h3>{product.name}</h3>
                <p>{product.summary}</p>
                <Link className="text-link" href="/honey">Ask about this honey <ArrowRight size={16} /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="conservation" id="conservation">
        <div className="shell conservation__grid">
          <div className="conservation__visual">
            <Image
              alt="Nyukimali beekeeping training in the field"
              fill
              sizes="(max-width: 850px) 100vw, 42vw"
              src="/images/DSC07424.JPG"
            />
          </div>
          <div className="conservation__content">
            <p className="section-kicker">Conservation is the foundation</p>
            <h2>The Itigi Thicket is not a backdrop. It is part of the work.</h2>
            <p>
              This distinctive Central Tanzanian ecosystem supports remarkable biodiversity and natural forage for bees. Nyukimali’s approach is simple: protect the conditions that make exceptional honey possible.
            </p>
            <ul className="check-list">
              <li><Check size={17} /> Bee-friendly harvesting and habitat care</li>
              <li><Check size={17} /> A respect for local knowledge and community benefit</li>
              <li><Check size={17} /> Experiences designed to deepen connection with place</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="experiences section shell" id="experiences">
        <div className="section-heading section-heading--wide">
          <div>
            <p className="section-kicker">Come closer</p>
            <h2>More than a product.<br />A place to experience.</h2>
          </div>
          <p className="section-heading__note">Every visit is arranged by enquiry, so we can respond thoughtfully to the season and your group.</p>
        </div>
        <div className="experience-grid">
          {site.experiences.map((experience, index) => (
            <article className="experience-card" key={experience.name}>
              <span className="experience-card__index">0{index + 1}</span>
              <div>
                <p className="availability">{experience.availability}</p>
                <h3>{experience.name}</h3>
                <p>{experience.summary}</p>
              </div>
              <Link aria-label={`Learn about ${experience.name}`} className="round-link" href="/experiences"><ArrowUpRight size={22} /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="location-band" id="location">
        <div className="shell location-band__content">
          <MapPin size={22} />
          <p><strong>Doroto Village, Singida Region</strong><span>Detailed visitor directions are shared once your enquiry is confirmed.</span></p>
          <Link className="text-link text-link--light" href="/experiences">Plan your route <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="enquire section shell" id="enquire">
        <div className="enquire__lead">
          <p className="section-kicker">Start a conversation</p>
          <h2>Tell us what brings you to Nyukimali.</h2>
          <p>For honey orders, visits, partnerships and general questions—we would be pleased to hear from you.</p>
          <div className="contact-options">
            <a href={`mailto:${site.contact.salesEmail}`}><Mail size={17} /> {site.contact.salesEmail}</a>
            <a href={`tel:${site.contact.phone.replace(/\s/g, '')}`}><Phone size={17} /> {site.contact.phone}</a>
            <a href={whatsappURL} rel="noreferrer" target="_blank"><MessageCircle size={17} /> WhatsApp</a>
          </div>
        </div>
        <EnquiryForm whatsAppNumber={site.contact.whatsAppNumber} />
      </section>

      <section className="closing shell">
        <div>
          <span className="closing__mark" aria-hidden="true" />
          <p>Nyukimali Honey &amp; Apiaries</p>
        </div>
        <h2>Rooted in habitat.<br />Gathered with care.</h2>
        <Link className="text-link" href="/admin">Client CMS <CircleArrowRight size={16} /></Link>
      </section>
    </div>
  )
}

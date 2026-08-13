import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

type Detail = {
  text: string
  title: string
}

type InformationPageProps = {
  ctaLabel: string
  ctaPath: string
  description: string
  details: Detail[]
  eyebrow: string
  imageAlt: string
  imagePath: string
  title: string
}

export function InformationPage({
  ctaLabel,
  ctaPath,
  description,
  details,
  eyebrow,
  imageAlt,
  imagePath,
  title,
}: InformationPageProps) {
  return (
    <article className="detail-page">
      <section className="detail-hero">
        <Image
          alt={imageAlt}
          className="detail-hero__image"
          fill
          priority
          sizes="100vw"
          src={imagePath}
        />
        <div className="detail-hero__wash" />
        <div className="detail-hero__content shell">
          <p className="hero__eyebrow"><span /> {eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>

      <section className="detail-content section shell">
        <div className="section-label">Nyukimali</div>
        <div>
          <p className="detail-content__lede">Every part of Nyukimali begins with care for the living landscape around Doroto Village.</p>
          <div className="detail-grid">
            {details.map((detail) => (
              <article className="detail-card" key={detail.title}>
                <h2>{detail.title}</h2>
                <p>{detail.text}</p>
              </article>
            ))}
          </div>
          <Link className="button button-dark detail-content__cta" href={ctaPath}>
            {ctaLabel} <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </article>
  )
}

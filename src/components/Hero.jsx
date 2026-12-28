import { featured, highlight } from './Experiments'
import './Hero.css'

export default function Hero() {
    return (
        <section className="hero" id="hero">
            <div className="container hero__pair">
                <div className="hero__content exp-card" onMouseMove={highlight}>
                    <h1 className="hero__label">Field Notes</h1>
                    <p className="hero__sub">
                        Welcome to my learning lab. I'm exploring vibe coding as a creative
                        practice and building tools for understanding how data shapes Asian American
                        identity, politics, and culture.
                    </p>
                    <a className="hero__browse" href="#experiments">Browse projects ↓</a>
                </div>
                <a className="hero__content exp-card hero__feature" onMouseMove={highlight}
                    href={featured.link} target="_blank" rel="noreferrer">
                    <p className="hero__label">Featured Project</p>
                    {featured.image
                        ? <img src={featured.image} alt={featured.imageAlt} />
                        : <div className="exp-card__desc">{featured.desc}</div>}
                    <h2 className="exp-card__title">{featured.title} <span aria-hidden="true">↗</span></h2>
                </a>
            </div>
        </section>
    )
}

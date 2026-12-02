import type { CSSProperties } from 'react'
import BookCover from './BookCover'

export type Pick = {
    title: string
    author: string
    genre: string
    note: string
    bookseller: string
    cover: { bg: string; ink: string }
    year: number | null
    coverUrl: string | null
    link: string | null
}

const Picks = ({ picks }: { picks: Pick[] }) => {
    return (
        <section id="coups-de-coeur" aria-labelledby="picks-title">
            <div className="picks__inner">
                <header className="picks__header">
                    <h2 id="picks-title" className="picks__title">Nos coups de cœur</h2>
                    <p className="picks__lede">Trois livres que nous conseillons ce mois-ci.</p>
                </header>

                <ol className="picks__list">
                    {picks.map((pick) => (
                        <li className="pick" key={pick.title}>
                           <BookCover title={pick.title} author={pick.author} coverUrl={pick.coverUrl} fallback={pick.cover} />

                            <div className="pick__info">
                                <h3 className="pick__title">{pick.title}</h3>
                                <p className="pick__meta">
                                    {pick.author}, {pick.genre.toLowerCase()}
                                    {pick.year !== null && <>, {pick.year}</>}
                                </p>
                            </div>

                            <figure className="pick__note">
                                <blockquote>
                                    <p>{pick.note}</p>
                                </blockquote>
                                <figcaption>{pick.bookseller}, libraire</figcaption>
                            </figure>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

export default Picks
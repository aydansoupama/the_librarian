import { useEffect, useRef, useState } from 'react'
import { useLenis } from 'lenis/react'

type Milestone = { year: string; title: string; text: string }

const milestones: Milestone[] = [
    {
        year: '1987',
        title: 'Trois étagères dans un ancien atelier',
        text: 'Marthe Delorme rachète l\u2019atelier de reliure de la rue et y installe trois étagères de livres d\u2019occasion. La presse à relier est toujours dans la vitrine.',
    },
    {
        year: '1996',
        title: 'Le premier club de lecture',
        text: 'Douze lecteurs, un jeudi sur deux, autour d\u2019une théière. Le club ne s\u2019est jamais arrêté depuis.',
    },
    {
        year: '2004',
        title: 'La cave devient le coin des enfants',
        text: 'Coussins, albums à hauteur d\u2019enfant et une heure du conte chaque mercredi après-midi.',
    },
    {
        year: '2013',
        title: 'La relève',
        text: 'Sa petite-fille reprend la boutique, garde les vieux rayonnages en chêne et ouvre la librairie aux livres neufs.',
    },
    {
        year: '2026',
        title: 'The Librarian',
        text: 'La librairie prend son nom actuel et propose la réservation en ligne, avec retrait en magasin.',
    },
]

const History = () => {
    const listRef = useRef<HTMLOListElement>(null)
    const [lit, setLit] = useState(0)

    const update = () => {
        const list = listRef.current
        if (!list) return

        const threshold = window.innerHeight * 0.6
        const rect = list.getBoundingClientRect()
        const progress = Math.min(1, Math.max(0, (threshold - rect.top) / rect.height))
        list.style.setProperty('--progress', progress.toFixed(4))

        const items = Array.from(list.children) as HTMLElement[]
        setLit(items.filter((el) => el.getBoundingClientRect().top < threshold).length)
    }

    useLenis(update)
    useEffect(update, [])

    return (
        <section id="histoire">
            <div className="history__inner">
                <header className="history__intro">
                    <h2 className="history__title">Notre histoire</h2>
                    <p className="history__lede">
                        Près de quarante ans de livres, trois générations de libraires et les mêmes
                        rayonnages en chêne.
                    </p>
                </header>

                <ol className="history__list" ref={listRef}>
                    {milestones.map((m, i) => (
                        <li key={m.year} className={`history__item${i < lit ? ' is-lit' : ''}`}>
                            <time className="history__year" dateTime={m.year}>{m.year}</time>
                            <span className="history__dot" aria-hidden="true" />
                            <div className="history__body">
                                <h3 className="history__item-title">{m.title}</h3>
                                <p>{m.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

export default History
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import BookCover from './BookCover'

export type Release = {
    title: string
    author: string
    genre: string
    coverUrl: string | null
}

const FALLBACKS = [
    { bg: '#3a1e2c', ink: '#f6ece9' },
    { bg: '#ad3158', ink: '#ffffff' },
    { bg: '#6e5560', ink: '#ffffff' },
]

const Releases = ({ releases }: { releases: Release[] }) => {
    const shelfRef = useRef<HTMLUListElement>(null)
    const targetRef = useRef(0) // position visée, en nombre de livres depuis le début de la liste triplée
    const settleRef = useRef<number | undefined>(undefined)
    const [current, setCurrent] = useState(0)

    const total = releases.length
    const loop = [...releases, ...releases, ...releases]
    const wrap = (i: number) => ((i % total) + total) % total

    // Largeur d'un pas : une couverture + l'espace qui la suit
    const stepWidth = () => {
        const items = shelfRef.current?.children
        if (!items || items.length < 2) return 1
        return (items[1] as HTMLElement).offsetLeft - (items[0] as HTMLElement).offsetLeft
    }

    const jumpTo = (i: number) => {
        shelfRef.current?.scrollTo({ left: i * stepWidth(), behavior: 'instant' })
    }

    // Départ sur la copie du milieu, et position conservée au redimensionnement
    useEffect(() => {
        const shelf = shelfRef.current
        if (!shelf || total === 0) return
        targetRef.current = total
        jumpTo(total)

        const ro = new ResizeObserver(() => jumpTo(targetRef.current))
        ro.observe(shelf)
        return () => {
            ro.disconnect()
            window.clearTimeout(settleRef.current)
        }
    }, [total])

    const move = (direction: 1 | -1) => {
        const shelf = shelfRef.current
        if (!shelf) return
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        targetRef.current += direction
        shelf.scrollTo({ left: targetRef.current * stepWidth(), behavior: reduce ? 'instant' : 'smooth' })
        setCurrent(wrap(targetRef.current))
    }

    const onScroll = () => {
        const shelf = shelfRef.current
        if (!shelf) return
        setCurrent(wrap(Math.round(shelf.scrollLeft / stepWidth())))

        // Quand le défilement s'arrête, on revient sans bruit dans la copie du milieu
        window.clearTimeout(settleRef.current)
        settleRef.current = window.setTimeout(() => {
            let i = Math.round(shelf.scrollLeft / stepWidth())
            if (i < total) i += total
            else if (i >= total * 2) i -= total
            else {
                targetRef.current = i
                return
            }
            targetRef.current = i
            jumpTo(i)
        }, 150)
    }

    const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault()
            move(1)
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault()
            move(-1)
        }
    }

    if (total === 0) return null

    return (
        <section id="nouveautes" aria-labelledby="releases-title">
            <div className="releases__inner">
                <header className="releases__header">
                    <div>
                        <h2 id="releases-title" className="releases__title">Nouveautés</h2>
                        <p className="releases__lede">Arrivés cette semaine sur nos tables.</p>
                    </div>

                    <div className="releases__controls">
                        <button type="button" onClick={() => move(-1)} aria-label="Livre précédent">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                        </button>
                        <button type="button" onClick={() => move(1)} aria-label="Livre suivant">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                </header>

                <ul
                    className="releases__shelf"
                    ref={shelfRef}
                    onScroll={onScroll}
                    onKeyDown={onKeyDown}
                    tabIndex={0}
                    aria-label="Nouveautés. Utilisez les flèches gauche et droite pour parcourir."
                    data-lenis-prevent-horizontal
                >
                    {loop.map((book, i) => {
                        const isClone = i < total || i >= total * 2
                        return (
                            <li className="release" key={i} aria-hidden={isClone || undefined}>
                                <BookCover
                                    title={book.title}
                                    author={book.author}
                                    coverUrl={book.coverUrl}
                                    fallback={FALLBACKS[wrap(i) % FALLBACKS.length]}
                                />
                                <h3 className="release__title">{book.title}</h3>
                                <p className="release__author">{book.author}</p>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}

export default Releases
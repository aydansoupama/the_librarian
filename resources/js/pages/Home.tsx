import Footer from '@/components/Footer';
import { useMemo, type PointerEvent } from 'react'

const SPINES = ['#ad3158', '#6e5560', '#e6b7bc', '#5a2a3f', '#8c4a5e', '#2b1520', '#c98a92', '#4a3540']

type Book = { w: number; h: number; c: string; tilt: number }

function makeShelf(seed: number): Book[] {
    let s = seed
    const rand = () => (s = (s * 16807) % 2147483647) / 2147483647
    return Array.from({ length: 70 }, () => ({
        w: 14 + Math.round(rand() * 24),
        h: 68 + Math.round(rand() * 30),
        c: SPINES[Math.floor(rand() * SPINES.length)],
        tilt: rand() < 0.05 ? (rand() < 0.5 ? -7 : 7) : 0,
    }))
}

const Home = () => {
    const shelves = useMemo(() => [11, 47, 83, 129].map(makeShelf), [])

    const moveLight = (e: PointerEvent<HTMLElement>) => {
        const el = e.currentTarget
        const r = el.getBoundingClientRect()
        el.style.setProperty('--x', `${e.clientX - r.left}px`)
        el.style.setProperty('--y', `${e.clientY - r.top}px`)
        el.classList.add('is-lit')
    }

    return (
        <>
            <main>
                <section id="hero__section" onPointerMove={moveLight}>
                    <div className="hero__shelves" aria-hidden="true">
                        {shelves.map((books, i) => (
                            <div className="hero__shelf" key={i}>
                                {books.map((b, j) => (
                                    <span
                                        key={j}
                                        className="hero__book"
                                        style={{
                                            width: b.w,
                                            height: `${b.h}%`,
                                            backgroundColor: b.c,
                                            transform: b.tilt ? `rotate(${b.tilt}deg)` : undefined,
                                        }}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>

                    <div className="hero__dark" aria-hidden="true" />

                    <div className="hero__content">
                        <h1 id="hero__section-title">The Librarian</h1>
                        <p className="hero__lede">Quelque part dans ces rayons, votre prochain livre vous attend.</p>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    )
}

export default Home
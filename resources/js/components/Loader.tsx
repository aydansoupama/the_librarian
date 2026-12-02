import { useEffect, useState } from 'react'
import { useLenis } from 'lenis/react'

const MIN_TIME = 1200 // durée minimale d'affichage (ms), pour éviter un simple flash
const MAX_TIME = 5000 // au-delà, on affiche le site quoi qu'il arrive
const FADE_TIME = 700 // doit correspondre à la transition CSS

const Loader = () => {
    const [progress, setProgress] = useState(0)
    const [done, setDone] = useState(false)
    const [gone, setGone] = useState(false)
    const lenis = useLenis()

    // Bloque le défilement pendant le chargement
    useEffect(() => {
        if (!lenis) return
        if (done) lenis.start()
        else lenis.stop()
    }, [lenis, done])

    useEffect(() => {
        const start = performance.now()

        const images = Array.from(document.images).map((img) =>
            img.complete
                ? Promise.resolve()
                : new Promise<void>((resolve) => {
                      img.addEventListener('load', () => resolve(), { once: true })
                      img.addEventListener('error', () => resolve(), { once: true })
                  }),
        )

        const tasks: Promise<unknown>[] = [document.fonts.ready, ...images]
        let loaded = 0
        tasks.forEach((task) =>
            task.then(() => {
                loaded += 1
                setProgress(loaded / tasks.length)
            }),
        )

        const timeout = new Promise((resolve) => setTimeout(resolve, MAX_TIME))

        Promise.race([Promise.all(tasks), timeout]).then(() => {
            const wait = Math.max(0, MIN_TIME - (performance.now() - start))
            setTimeout(() => {
                setProgress(1)
                setDone(true)
                setTimeout(() => setGone(true), FADE_TIME)
            }, wait)
        })
    }, [])

    if (gone) return null

    return (
        <div className={`loader${done ? ' is-done' : ''}`} role="status" aria-live="polite">
            <p className="loader__name">The Librarian</p>
            <div className="loader__bar" aria-hidden="true">
                <span style={{ transform: `scaleX(${progress})` }} />
            </div>
            <span className="visually-hidden">{done ? 'Chargement terminé' : 'Chargement en cours'}</span>
        </div>
    )
}

export default Loader
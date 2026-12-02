import '../css/app.css'
import 'lenis/dist/lenis.css'
import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'
import { ReactLenis } from 'lenis/react'
import Loader from './components/Loader'

createInertiaApp({
      title: (title) => (title ? `${title} | The Librarian` : 'The Librarian, librairie indépendante'),
    resolve: (name) => {
        const pages = import.meta.glob('./pages/**/*.tsx', { eager: true })
        const page = pages[`./pages/${name}.tsx`]
        if (!page) throw new Error(`Page introuvable : ${name}`)
        return page as never
    },
    setup({ el, App, props }) {
        createRoot(el).render(
            <>
                <ReactLenis
                    root
                    options={{
                        autoRaf: true,
                        lerp: 0.08,
                        smoothWheel: true,
                        anchors: { offset: 0 },
                    }}
                />
                <Loader />
                <App {...props} />
            </>
        )
    },
})
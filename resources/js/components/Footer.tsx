import type { FormEvent } from 'react'

type FooterLink = { label: string; href: string }

const contact = [
    { label: 'Adresse', value: '1 Avenue du Livre, 75001 Paris' },
    {
        label: 'Horaires',
        value: [
            { days: 'Lundi', hours: '14 h – 19 h' },
            { days: 'Mardi au samedi', hours: '10 h – 19 h' },
            { days: 'Dimanche', hours: 'Fermé' },
        ],
    },
    { label: 'Téléphone', value: '+33 01 00 00 00 00' },
    { label: 'E-mail', value: 'contact@thelibrarian.fr' },
]

const columns: { title: string; links: FooterLink[] }[] = [
    {
        title: 'La librairie',
        links: [
            { label: 'Coups de cœur', href: '#coups-de-coeur' },
            { label: 'Nouveautés', href: '#nouveautes' },
            { label: 'Rendez-vous', href: '#rendez-vous' },
            { label: 'Notre histoire', href: '#histoire' },
        ],
    },
    {
        title: 'Services',
        links: [
            { label: 'Commander un livre', href: '#' },
            { label: 'Réserver en ligne', href: '#' },
            { label: 'Carte cadeau', href: '#' },
        ],
    },
    {
        title: 'Nous suivre',
        links: [
            { label: 'Instagram', href: '#' },
            { label: 'Facebook', href: '#' },
            { label: 'TikTok', href: '#' },
        ],
    },
]

const legal: FooterLink[] = [
    { label: 'Mentions légales', href: '#' },
    { label: 'CGV', href: '#' },
    { label: 'Cookies', href: '#' },
]

const Footer = () => {
    const subscribe = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        // À brancher plus tard sur une route Laravel avec useForm d'Inertia
    }

    return (
        <footer id="footer">
            <div id="footer__content">
                <div className="footer__contact">
                    <h3 className="footer__title">Une librairie qui fait sourire</h3>
                    <dl className="footer__infos">
                        {contact.map((item) => (
                            <div className="footer__info" key={item.label}>
                                <dt>{item.label}</dt>
                                <dd>
                                    {typeof item.value === 'string' ? (
                                        item.value
                                    ) : (
                                        <ul className="footer__hours">
                                            {item.value.map((slot) => (
                                                <li key={slot.days}>
                                                    <span>{slot.days}</span>
                                                    <span className="footer__hours-time">{slot.hours}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="footer__nav">
                    {columns.map((col) => (
                        <nav className="footer__col" aria-label={col.title} key={col.title}>
                            <h4 className="footer__col-title">{col.title}</h4>
                            <ul>
                                {col.links.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} className="footer__link">{link.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>
            </div>

            <hr className="footer__rule" />

            <div id="footer__newsletter">
                <div>
                    <p className="footer__newsletter-title">La lettre du Libraire</p>
                    <p className="footer__newsletter-text">
                        Un e-mail par mois: nos coups de cœur et les prochains rendez-vous.
                    </p>
                </div>
                <form className="footer__form" onSubmit={subscribe}>
                    <label htmlFor="newsletter-email">Votre e-mail</label>
                    <div className="footer__form-row">
                        <input
                            id="newsletter-email"
                            type="email"
                            name="email"
                            placeholder="prenom@exemple.fr"
                            autoComplete="email"
                            required
                        />
                        <button type="submit">S&apos;inscrire</button>
                    </div>
                </form>
            </div>

            <div id="footer__banner">
                <h3 id="footer__banner-title">The Librarian</h3>
                <ul id="footer__banner-menu">
                    {legal.map((link) => (
                        <li className="footer__banner-item" key={link.label}>
                            <a href={link.href} className="footer__banner-link">{link.label}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    )
}

export default Footer
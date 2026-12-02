export type LibraryEvent = {
    start: string
    type: string
    title: string
    text: string
    access: string
}

type Props = { events: { upcoming: LibraryEvent[]; past: LibraryEvent[] } }

const TZ = 'Europe/Paris'
const dayFmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', timeZone: TZ })
const monthFmt = new Intl.DateTimeFormat('fr-FR', { month: 'long', timeZone: TZ })
const weekdayFmt = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', timeZone: TZ })
const timeFmt = new Intl.DateTimeFormat('fr-FR', { hour: 'numeric', minute: '2-digit', timeZone: TZ })
const fullFmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ })

// « 15:00 » devient « 15 h », « 10:30 » devient « 10 h 30 »
const frenchTime = (date: Date) => {
    const [h, m] = timeFmt.format(date).split(':')
    return m === '00' ? `${h}\u00a0h` : `${h}\u00a0h\u00a0${m}`
}

const EventRow = ({ event }: { event: LibraryEvent }) => {
    const date = new Date(event.start)

    return (
        <li className="event">
            <time className="event__date" dateTime={event.start}>
                <span className="event__day">{dayFmt.format(date)}</span>
                <span className="event__month">{monthFmt.format(date)}</span>
                <span className="event__weekday">{weekdayFmt.format(date)}</span>
            </time>

            <div className="event__main">
                <p className="event__type">{event.type}</p>
                <h3 className="event__title">{event.title}</h3>
                <p className="event__text">{event.text}</p>
            </div>

            <dl className="event__side">
                <div>
                    <dt>Heure</dt>
                    <dd>{frenchTime(date)}</dd>
                </div>
                <div>
                    <dt>Accès</dt>
                    <dd>{event.access}</dd>
                </div>
            </dl>
        </li>
    )
}

const Events = ({ events }: Props) => {
    return (
        <section id="rendez-vous" aria-labelledby="events-title">
            <div className="events__inner">
                <header className="events__header">
                    <h2 id="events-title" className="events__title">Rendez-vous</h2>
                    <p className="events__lede">Clubs de lecture, ateliers et soirées, à la librairie.</p>
                </header>

                {events.upcoming.length > 0 ? (
                    <ol className="events__list">
                        {events.upcoming.map((event) => (
                            <EventRow event={event} key={event.start} />
                        ))}
                    </ol>
                ) : (
                    <p className="events__empty">
                        Pas de rendez-vous prévu pour le moment. Le programme du mois prochain arrive bientôt.
                    </p>
                )}

                {events.past.length > 0 && (
                    <details className="events__past">
                        <summary>Rendez-vous passés ({events.past.length})</summary>
                        <ul>
                            {events.past.map((event) => (
                                <li key={event.start}>
                                    <time dateTime={event.start}>{fullFmt.format(new Date(event.start))}</time>
                                    <span>{event.type}, {event.title}</span>
                                </li>
                            ))}
                        </ul>
                    </details>
                )}
            </div>
        </section>
    )
}

export default Events
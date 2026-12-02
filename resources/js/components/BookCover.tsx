import type { CSSProperties } from 'react'

type Props = {
    title: string
    author: string
    coverUrl: string | null
    fallback: { bg: string; ink: string }
}

const BookCover = ({ title, author, coverUrl, fallback }: Props) => {
    if (coverUrl) {
        return (
            <img
                className="book-cover book-cover--photo"
                src={coverUrl}
                alt=""
                width={300}
                height={450}
                loading="eager"
                decoding="async"
            />
        )
    }

    return (
        <div
            className="book-cover"
            aria-hidden="true"
            style={{ '--cover-bg': fallback.bg, '--cover-ink': fallback.ink } as CSSProperties}
        >
            <span className="book-cover__author">{author}</span>
            <span className="book-cover__title">{title}</span>
        </div>
    )
}

export default BookCover
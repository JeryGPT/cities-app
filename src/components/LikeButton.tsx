"use client"

import { useState } from "react"

export default function LikeButton({ cityName }: { cityName: string }) {
    const [liked, setLiked] = useState(false)

    return (
        <button
            type="button"
            onClick={() => setLiked(prev => !prev)}
            aria-pressed={liked}
            aria-label={`Like ${cityName}`}
            className={`shrink-0 cursor-pointer p-1 transition-colors ${
                liked ? "text-red-500" : "text-neutral-400 hover:text-red-400"
            }`}
        >
            <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill={liked ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
            >
                <path d="M12 20s-8-4.8-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.2-8 11-8 11Z" />
            </svg>
        </button>
    )
}
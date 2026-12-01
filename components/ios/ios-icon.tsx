"use client"

import AppIcon from "./app-icon"

interface IOSIconProps {
    icon: string
    title: string
    onClick: () => void
    layoutId: string
    /** Optical correction for icons drawn with transparent padding. */
    scale?: number
    /** Optional shadow utilities for the icon tile. */
    shadowClassName?: string
}

export default function IOSIcon({
    icon,
    title,
    onClick,
    layoutId,
    scale,
    shadowClassName,
}: IOSIconProps) {
    return (
        <div className="flex flex-col items-center">
            <AppIcon
                icon={icon}
                alt={title}
                layoutId={layoutId}
                size={80}
                scale={scale}
                shadowClassName={shadowClassName}
                onClick={onClick}
            />

            <span className="mt-2 text-[15px] font-medium text-white text-center leading-none [text-shadow:0_1px_3px_rgba(0,0,0,0.35)]">
                {title}
            </span>
        </div>
    )
}

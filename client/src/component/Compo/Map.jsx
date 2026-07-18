import React, { useState, useEffect, useRef } from 'react'

const Map = () => {
    const [isVisible, setIsVisible] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const containerRef = useRef(null)

    useEffect(() => {
        const fallbackTimer = setTimeout(() => setIsVisible(true), 400)

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                    observer.unobserve(entry.target)
                    clearTimeout(fallbackTimer)
                }
            },
            { threshold: 0.05 }
        )

        if (containerRef.current) {
            observer.observe(containerRef.current)
        }

        return () => {
            observer.disconnect()
            clearTimeout(fallbackTimer)
        }
    }, [])

    return (
        <div className="Map w-full max-w-4xl mx-auto p-4">
            <div
                ref={containerRef}
                className={`relative h-[280px] w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm transition-[opacity,transform] duration-[550ms] ease-out
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
                {/* Skeleton Loader */}
                {isLoading && (
                    <div className="absolute inset-0 bg-gray-100 animate-pulse flex items-center justify-center">
                        <span className="text-sm text-gray-400 font-medium">Loading Map...</span>
                    </div>
                )}

                {/* Updated Correct Embed URL */}
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3669.7!2d72.6080!3d23.0930!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f0b0000001%3A0x1!2sMotera%2C+Ahmedabad%2C+Gujarat+380005!5e0!3m2!1sen!2sin!4v1"
                    className={`block h-full w-full border-none transition-opacity duration-300
            ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    onLoad={() => setIsLoading(false)}
                    title="Location Map"
                />
            </div>
        </div>
    )
}

export default Map

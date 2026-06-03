import React, { useEffect, useRef, ReactNode } from 'react';

interface GlowCardProps {
    children: ReactNode;
    className?: string;
    glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange' | 'white';
}

const glowColorMap = {
    blue: { base: 220, spread: 200 },
    purple: { base: 280, spread: 300 },
    green: { base: 120, spread: 200 },
    red: { base: 0, spread: 200 },
    orange: { base: 30, spread: 200 },
    white: { base: 0, spread: 0 } // Perfect for your Luxury White theme
};

const GlowCard: React.FC<GlowCardProps> = ({
    children,
    className = '',
    glowColor = 'white'
}) => {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const syncPointer = (e: PointerEvent) => {
            const { clientX: x, clientY: y } = e;
            if (cardRef.current) {
                const rect = cardRef.current.getBoundingClientRect();
                cardRef.current.style.setProperty('--x', (x - rect.left).toFixed(2));
                cardRef.current.style.setProperty('--y', (y - rect.top).toFixed(2));
            }
        };

        window.addEventListener('pointermove', syncPointer);
        return () => window.removeEventListener('pointermove', syncPointer);
    }, []);

    const { base, spread } = glowColorMap[glowColor];

    return (
        <div
            ref={cardRef}
            style={{
                '--base': base,
                '--spread': spread,
                '--outer': '1',
                '--size': '250',
            } as React.CSSProperties}
            className={`relative group overflow-hidden rounded-2xl border border-white/5 bg-white/5 p-8 backdrop-blur-md transition-all duration-300 hover:border-white/20 ${className}`}
        >
            {/* Spotlight Effect Overlay */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(var(--size) px circle at var(--x) px var(--y) px, rgba(255,255,255,0.08), transparent 80%)`
                }}
            />

            {/* Content Layer */}
            <div className="relative z-10 flex flex-column items-center text-center">
                {children}
            </div>
        </div>
    );
};

export { GlowCard };
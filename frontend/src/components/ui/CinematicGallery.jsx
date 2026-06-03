import React, { useEffect, useRef, useState } from 'react';

import carBack from '../../assets/car-back.jpeg';
import carFront34 from '../../assets/car-front-34.jpeg';
import carRear34 from '../../assets/car-rear-34.jpeg';
import carSide from '../../assets/car-side.jpeg';
import carTop from '../../assets/car-top.jpeg';
import carZoomHeadlight from '../../assets/car-zoom-headlight.jpeg';

/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  SCROLL TIMELINE  (progress 0 → 1 over 500vh)
 *
 *  0.00 → 0.15  : Section enters. Header fades in, grid scales up from 0.85 → 1
 *  0.15 → 0.45  : HOLD — all 6 photos visible, background black, user reads grid
 *  0.45 → 0.75  : ZOOM PHASE — side photos fade out, center (front34) zooms 1→12
 *                              a dark vignette covers the whole screen
 *  0.75 → 1.00  : INFO PHASE — zoomed car fades out, spec cards fade in
 * ─────────────────────────────────────────────────────────────────────────────
 */

const ease = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const norm = (v, a, b) => clamp((v - a) / (b - a), 0, 1);

const SPECS = [
    { label: 'Engine', value: '4.0L V8 Twin-Turbo' },
    { label: 'Horsepower', value: '789 HP' },
    { label: '0–100 km/h', value: '2.9 sec' },
    { label: 'Top Speed', value: '330 km/h' },
    { label: 'Torque', value: '900 Nm' },
    { label: 'Weight', value: '1,340 kg' },
];

export default function CinematicGallery() {
    const wrapRef = useRef(null);
    const [p, setP] = useState(0); // raw progress 0→1

    useEffect(() => {
        const onScroll = () => {
            if (!wrapRef.current) return;
            const rect = wrapRef.current.getBoundingClientRect();
            const travel = rect.height - window.innerHeight;
            const raw = clamp(-rect.top / travel, 0, 1);
            setP(raw);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    /* ── phase values ── */
    const gridIn = ease(norm(p, 0.00, 0.15));   // grid entrance
    const holdOpacity = norm(p, 0.00, 0.15);         // general visibility
    const sideOut = ease(norm(p, 0.45, 0.68));   // side photos fade out
    const zoomIn = ease(norm(p, 0.45, 0.75));   // center zoom 1→12
    const carFadeOut = ease(norm(p, 0.72, 0.85));   // zoomed car fades out
    const specsIn = ease(norm(p, 0.78, 1.00));   // spec cards appear

    const sideOpacity = 1 - sideOut;
    const centerScale = 1 + zoomIn * 11;            // 1 → 12
    const centerZ = zoomIn > 0 ? 30 : 1;
    const carOpacity = 1 - carFadeOut;
    const gridScale = 0.88 + gridIn * 0.12;       // 0.88 → 1.00 on enter

    /* header fades out as zoom starts */
    const headerOp = clamp(1 - ease(norm(p, 0.30, 0.50)), 0, 1);

    return (
        <section ref={wrapRef} className="cg-wrapper">
            <div className="cg-sticky">

                {/* ░░ PURE BLACK BASE ░░ */}
                <div className="cg-black-base" />

                {/* ░░ HEADER ░░ */}
                <div className="cg-header" style={{ opacity: headerOp }}>
                    <span className="cg-eyebrow">The Masterpiece</span>
                    <h2 className="cg-title">Novaleaf Design Language</h2>
                </div>

                {/* ░░ PHOTO GRID ░░ */}
                <div
                    className="cg-grid"
                    style={{
                        opacity: holdOpacity,
                        transform: `scale(${gridScale})`,
                    }}
                >
                    {/* side photos */}
                    <div className="cg-cell cg-top" style={{ opacity: sideOpacity }}><img src={carTop} alt="" /></div>
                    <div className="cg-cell cg-side" style={{ opacity: sideOpacity }}><img src={carSide} alt="" /></div>
                    <div className="cg-cell cg-back" style={{ opacity: sideOpacity }}><img src={carBack} alt="" /></div>
                    <div className="cg-cell cg-rear" style={{ opacity: sideOpacity }}><img src={carRear34} alt="" /></div>
                    <div className="cg-cell cg-zoom" style={{ opacity: sideOpacity }}><img src={carZoomHeadlight} alt="" /></div>

                    {/* CENTER HERO */}
                    <div
                        className="cg-cell cg-hero"
                        style={{
                            transform: `scale(${centerScale})`,
                            transformOrigin: 'center center',
                            opacity: carOpacity,
                            zIndex: centerZ,
                            transition: 'transform 0.06s linear, opacity 0.1s ease',
                        }}
                    >
                        <img src={carFront34} alt="Hero car" />
                    </div>
                </div>

                {/* ░░ SPEC CARDS (appear after zoom) ░░ */}
                <div
                    className="cg-specs"
                    style={{
                        opacity: specsIn,
                        transform: `translateY(${(1 - specsIn) * 40}px)`,
                        pointerEvents: specsIn > 0.5 ? 'auto' : 'none',
                    }}
                >
                    <p className="cg-specs-label">Technical Specifications</p>
                    <div className="cg-specs-grid">
                        {SPECS.map((s, i) => (
                            <div
                                key={s.label}
                                className="cg-spec-card"
                                style={{
                                    transitionDelay: `${i * 60}ms`,
                                    opacity: specsIn,
                                    transform: `translateY(${(1 - specsIn) * 20}px)`,
                                }}
                            >
                                <span className="cg-spec-value">{s.value}</span>
                                <span className="cg-spec-label">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}

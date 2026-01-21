import { useEffect, useRef, useState } from 'react';

export default function MagneticCursor() {
    const cursorRef = useRef(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const updateCursor = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });

            if (cursorRef.current) {
                cursorRef.current.style.left = `${e.clientX}px`;
                cursorRef.current.style.top = `${e.clientY}px`;
            }
        };

        const handleMouseEnter = () => {
            if (cursorRef.current) {
                cursorRef.current.style.transform = 'scale(3)';
                cursorRef.current.style.opacity = '0.3';
            }
        };

        const handleMouseLeave = () => {
            if (cursorRef.current) {
                cursorRef.current.style.transform = 'scale(1)';
                cursorRef.current.style.opacity = '1';
            }
        };

        window.addEventListener('mousemove', updateCursor);

        const interactiveElements = document.querySelectorAll('button, a, .glass-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });

        return () => {
            window.removeEventListener('mousemove', updateCursor);
            interactiveElements.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed w-8 h-8 pointer-events-none z-[9999] mix-blend-difference hidden md:block"
                style={{
                    transform: 'translate(-50%, -50%)',
                    transition: 'transform 0.2s ease, opacity 0.2s ease',
                }}
            >
                <div className="w-full h-full rounded-full bg-white blur-sm" />
            </div>
            <div
                className="fixed w-1 h-1 bg-white rounded-full pointer-events-none z-[9999] hidden md:block"
                style={{
                    left: `${mousePos.x}px`,
                    top: `${mousePos.y}px`,
                    transform: 'translate(-50%, -50%)',
                }}
            />
        </>
    );
}

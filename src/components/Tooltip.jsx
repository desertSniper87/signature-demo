import { useState, useRef } from "react";
import { createPortal } from "react-dom";

export function Tooltip({ term, definition }) {
    const [show, setShow] = useState(false);
    const spanRef = useRef(null);

    const renderTooltip = () => {
        if (!show || !spanRef.current) return null;
        const rect = spanRef.current.getBoundingClientRect();

        return createPortal(
            <div
                className="glossary-tooltip"
                style={{
                    position: "absolute",
                    top: rect.top + window.scrollY - 30, // Show above
                    left: rect.left + window.scrollX + (rect.width / 2),
                    transform: "translate(-50%, -100%)",
                    zIndex: 1000
                }}
                role="tooltip"
            >
                <strong>{term}</strong>: {definition}
            </div>,
            document.body
        );
    };

    return (
        <>
            <span
                ref={spanRef}
                className="glossary-term"
                tabIndex="0"
                onMouseEnter={() => setShow(true)}
                onMouseLeave={() => setShow(false)}
                onFocus={() => setShow(true)}
                onBlur={() => setShow(false)}
                aria-describedby={`tooltip-${term}`}
            >
                {term}
            </span>
            {renderTooltip()}
        </>
    );
}

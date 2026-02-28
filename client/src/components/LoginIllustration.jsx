export default function LoginIllustration() {
    return (
        <div className="westud-illustration">
            <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                {/* Purple block */}
                <g className="westud-anim-purple" style={{ transformOrigin: '140px 175px' }}>
                    <rect x="100" y="50" width="80" height="250" fill="#6B38FB" />
                    <circle cx="145" cy="90" r="4" fill="#FFF" />
                    <circle cx="145" cy="90" r="1.5" fill="#000" />
                    <circle cx="165" cy="90" r="4" fill="#FFF" />
                    <circle cx="165" cy="90" r="1.5" fill="#000" />
                    <rect x="154" y="100" width="2" height="15" fill="#000" />
                </g>

                {/* Black block */}
                <g className="westud-anim-black" style={{ transformOrigin: '181px 220px' }}>
                    <rect x="156" y="140" width="50" height="160" fill="#1B1B1D" />
                    <circle cx="180" cy="165" r="5" fill="#FFF" />
                    <circle cx="178" cy="165" r="2" fill="#000" />
                    <circle cx="195" cy="165" r="5" fill="#FFF" />
                    <circle cx="193" cy="165" r="2" fill="#000" />
                </g>

                {/* Orange circle character */}
                <g className="westud-anim-orange" style={{ transformOrigin: '125px 300px' }}>
                    <path d="M 50 300 A 100 100 0 0 1 200 300 Z" fill="#F3732A" />
                    <circle cx="120" cy="255" r="4" fill="#000" />
                    <circle cx="165" cy="245" r="4" fill="#000" />
                    <path d="M 135 265 Q 145 275 155 265" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
                </g>

                {/* Yellow blob character */}
                <g className="westud-anim-yellow" style={{ transformOrigin: '230px 230px' }}>
                    <path d="M 190 300 L 190 230 A 40 40 0 0 1 270 230 L 270 300 Z" fill="#E9C40A" />
                    <circle cx="215" cy="240" r="3" fill="#000" />
                    <rect x="235" y="250" width="35" height="4" fill="#000" rx="2" transform="rotate(5, 235, 250)" />
                </g>
            </svg>
        </div>
    );
}

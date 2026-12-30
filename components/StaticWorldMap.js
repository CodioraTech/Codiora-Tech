export default function StaticWorldMap() {
    return (
        <div className="w-full h-full bg-forest flex items-center justify-center relative overflow-hidden p-6">
            <div className="absolute inset-0 dark-grid-bg opacity-60" aria-hidden="true" />
            <svg
                viewBox="0 0 360 180"
                fill="none"
                aria-hidden="true"
                className="relative z-10 w-full h-full max-w-sm opacity-90"
            >
                <circle cx="180" cy="90" r="68" stroke="rgba(220,229,220,0.25)" strokeWidth="1" />
                <ellipse cx="180" cy="90" rx="68" ry="26" stroke="rgba(220,229,220,0.18)" strokeWidth="1" />
                <ellipse cx="180" cy="90" rx="34" ry="68" stroke="rgba(220,229,220,0.18)" strokeWidth="1" />
                <line x1="112" y1="90" x2="248" y2="90" stroke="rgba(220,229,220,0.15)" strokeWidth="1" />
                <line x1="180" y1="22" x2="180" y2="158" stroke="rgba(220,229,220,0.15)" strokeWidth="1" />

                {/* Connection arcs from Dhaka node */}
                <path
                    d="M 218 82 Q 165 40 128 74"
                    stroke="#B8E986"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                />
                <path
                    d="M 218 82 Q 190 54 162 62"
                    stroke="#B8E986"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                />
                <path
                    d="M 218 82 Q 238 96 244 106"
                    stroke="#B8E986"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                />

                {/* Dhaka pin */}
                <circle cx="218" cy="82" r="10" fill="rgba(184,233,134,0.2)" />
                <circle cx="218" cy="82" r="4" fill="#B8E986" />

                {/* Remote collaboration nodes */}
                <circle cx="128" cy="74" r="3" fill="#FFFFFF" />
                <circle cx="162" cy="62" r="3" fill="#FFFFFF" />
                <circle cx="244" cy="106" r="3" fill="#FFFFFF" />
            </svg>
        </div>
    );
}

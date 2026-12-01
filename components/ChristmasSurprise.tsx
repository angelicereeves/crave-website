"use client";

export default function ChristmasSurprise() {
  return (
    <div className="santa-flight-overlay" aria-hidden="true">
      <div className="santa-flight">
        <svg
          viewBox="0 0 780 240"
          xmlns="http://www.w3.org/2000/svg"
          className="santa-illustration"
        >
          <defs>
            <linearGradient id="sleigh-red" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#991B1B" />
            </linearGradient>

            <linearGradient id="sleigh-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>

            {/* Reindeer illustration */}
            <g id="christmas-reindeer">
              {/* Tail */}
              <ellipse
                cx="10"
                cy="44"
                rx="13"
                ry="6"
                fill="#A16207"
                transform="rotate(-30 10 44)"
              />

              {/* Back legs */}
              <g className="reindeer-leg-back">
                <path
                  d="M30 66 L17 87 L28 104"
                  fill="none"
                  stroke="#92400E"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M28 104 L37 104"
                  stroke="#422006"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </g>

              {/* Front legs */}
              <g className="reindeer-leg-front">
                <path
                  d="M80 66 L98 84 L88 102"
                  fill="none"
                  stroke="#92400E"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M88 102 L97 102"
                  stroke="#422006"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </g>

              {/* Body */}
              <ellipse
                cx="55"
                cy="48"
                rx="44"
                ry="25"
                fill="#B77938"
              />

              {/* Belly */}
              <ellipse
                cx="58"
                cy="59"
                rx="28"
                ry="12"
                fill="#E7B77D"
              />

              {/* Neck */}
              <path
                d="M76 48 Q77 19 94 13 L109 33 L95 63 Z"
                fill="#B77938"
              />

              {/* Head */}
              <ellipse
                cx="105"
                cy="20"
                rx="23"
                ry="18"
                fill="#C58B4E"
              />

              {/* Muzzle */}
              <ellipse
                cx="124"
                cy="29"
                rx="15"
                ry="10"
                fill="#F2D0A4"
              />

              {/* Nose */}
              <circle cx="136" cy="25" r="7" fill="#DC2626" />

              {/* Eye */}
              <circle cx="111" cy="15" r="3.5" fill="#292524" />
              <circle cx="112" cy="14" r="1.2" fill="white" />

              {/* Ear */}
              <ellipse
                cx="87"
                cy="8"
                rx="11"
                ry="5"
                fill="#B77938"
                transform="rotate(-35 87 8)"
              />

              {/* Antlers */}
              <g
                fill="none"
                stroke="#78350F"
                strokeWidth="4"
                strokeLinecap="round"
              >
                <path d="M96 5 L87 -17 L91 -31" />
                <path d="M87 -17 L75 -24" />
                <path d="M89 -9 L101 -20" />
                <path d="M109 5 L115 -16 L111 -30" />
                <path d="M115 -16 L127 -24" />
              </g>

              {/* Red collar */}
              <path
                d="M82 30 L101 43"
                stroke="#DC2626"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Golden bell */}
              <circle cx="91" cy="43" r="6" fill="#FACC15" />
              <circle cx="91" cy="46" r="2" fill="#92400E" />
            </g>

            {/* Sparkle shape */}
            <g id="christmas-star">
              <path
                d="M0 -10 Q2 -2 10 0 Q2 2 0 10 Q-2 2 -10 0 Q-2 -2 0 -10"
                fill="#FACC15"
              />
            </g>
          </defs>

          {/* Magical sparkle trail */}
          <g className="santa-sparkles">
            <use href="#christmas-star" x="15" y="140" />
            <use href="#christmas-star" x="45" y="105" />
            <use href="#christmas-star" x="70" y="175" />
            <use href="#christmas-star" x="100" y="125" />
            <use href="#christmas-star" x="125" y="190" />

            <circle cx="30" cy="180" r="3" fill="#FDE68A" />
            <circle cx="80" cy="90" r="4" fill="#FACC15" />
            <circle cx="115" cy="155" r="3" fill="#FDE68A" />
          </g>

          {/* Presents */}
          <g transform="translate(115 70)">
            <rect width="48" height="45" rx="4" fill="#15803D" />
            <rect x="20" width="8" height="45" fill="#FACC15" />
            <rect y="17" width="48" height="8" fill="#FACC15" />

            <rect
              x="30"
              y="-20"
              width="40"
              height="40"
              rx="4"
              fill="#DC2626"
            />
            <rect x="46" y="-20" width="8" height="40" fill="#FDE68A" />
            <rect x="30" y="-4" width="40" height="8" fill="#FDE68A" />
          </g>

          {/* Santa's sack */}
          <path
            d="M165 112 Q126 62 161 40 Q199 15 218 68 L207 120 Z"
            fill="#B91C1C"
          />
          <path
            d="M158 48 Q182 60 202 44"
            fill="none"
            stroke="#FACC15"
            strokeWidth="6"
          />

          {/* Santa */}
          <g transform="translate(205 30)">
            {/* Body */}
            <ellipse cx="42" cy="82" rx="39" ry="45" fill="#DC2626" />

            {/* Coat trim */}
            <rect x="35" y="55" width="12" height="65" rx="5" fill="white" />

            {/* Belt */}
            <rect x="8" y="91" width="68" height="13" rx="4" fill="#292524" />
            <rect x="34" y="89" width="18" height="17" rx="3" fill="#FACC15" />
            <rect x="39" y="93" width="8" height="9" fill="#292524" />

            {/* Head */}
            <circle cx="42" cy="31" r="27" fill="#FFD1B3" />

            {/* Beard */}
            <path
              d="M15 34 Q4 65 30 73 Q42 86 56 73 Q80 64 69 34 Q42 55 15 34"
              fill="#FFFFFF"
            />

            {/* Cheeks */}
            <circle cx="24" cy="35" r="6" fill="#FDA4AF" />
            <circle cx="60" cy="35" r="6" fill="#FDA4AF" />

            {/* Eyes */}
            <circle cx="32" cy="26" r="3" fill="#292524" />
            <circle cx="52" cy="26" r="3" fill="#292524" />

            {/* Nose */}
            <ellipse cx="42" cy="36" rx="6" ry="5" fill="#FCA5A5" />

            {/* Smile */}
            <path
              d="M35 47 Q42 53 49 47"
              fill="none"
              stroke="#92400E"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Santa hat */}
            <path
              d="M13 18 Q20 -30 55 -12 Q77 -3 73 20 Z"
              fill="#DC2626"
            />
            <rect x="10" y="10" width="65" height="13" rx="7" fill="white" />
            <circle cx="66" cy="-10" r="10" fill="white" />

            {/* Arm */}
            <g className="santa-arm">
              <path
                d="M66 67 Q87 75 99 57"
                fill="none"
                stroke="#DC2626"
                strokeWidth="19"
                strokeLinecap="round"
              />
              <circle cx="98" cy="58" r="10" fill="white" />
              <circle cx="105" cy="55" r="9" fill="#166534" />
            </g>
          </g>

          {/* Sleigh */}
          <path
            d="M110 112 Q145 135 190 130 L275 130 Q306 128 315 93 Q344 122 319 155 Q302 180 263 181 L159 181 Q121 180 110 112 Z"
            fill="url(#sleigh-red)"
            stroke="#991B1B"
            strokeWidth="3"
          />

          {/* Gold sleigh trim */}
          <path
            d="M119 119 Q155 145 194 141 L275 141 Q310 139 321 112"
            fill="none"
            stroke="url(#sleigh-gold)"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Sleigh runners */}
          <g
            fill="none"
            stroke="url(#sleigh-gold)"
            strokeWidth="8"
            strokeLinecap="round"
          >
            <path d="M150 181 L142 201" />
            <path d="M270 181 L278 201" />
            <path d="M115 203 L297 203 Q333 203 337 181" />
          </g>

          {/* Reins */}
          <g
            fill="none"
            stroke="#B45309"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M310 86 Q390 115 455 106" />
            <path d="M310 86 Q460 135 610 89" />
          </g>

          {/* First reindeer */}
          <g transform="translate(350 77)">
            <g className="reindeer-bob">
              <use href="#christmas-reindeer" />
            </g>
          </g>

          {/* Second reindeer */}
          <g transform="translate(495 59)">
            <g className="reindeer-bob reindeer-delay">
              <use href="#christmas-reindeer" />
            </g>
          </g>

          {/* Leading reindeer */}
          <g transform="translate(635 40)">
            <g className="reindeer-bob reindeer-delay-two">
              <use href="#christmas-reindeer" />
            </g>
          </g>
        </svg>
      </div>

      <style jsx global>{`
        .santa-flight-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          overflow: hidden;
          pointer-events: none;
          user-select: none;
        }

        .santa-flight {
          position: absolute;
          top: 24%;
          left: 0;
          width: clamp(340px, 55vw, 780px);
          animation: santa-cross-screen 7s linear 0.8s both;
          will-change: transform;
        }

        .santa-illustration {
          display: block;
          width: 100%;
          height: auto;
          overflow: visible;
          filter: drop-shadow(0 5px 5px rgba(0, 0, 0, 0.12));
          animation: santa-float 1.6s ease-in-out infinite;
        }

        .reindeer-leg-front {
          transform-origin: 80px 66px;
          animation: reindeer-gallop 0.45s ease-in-out infinite alternate;
        }

        .reindeer-leg-back {
          transform-origin: 30px 66px;
          animation: reindeer-gallop 0.45s ease-in-out infinite alternate-reverse;
        }

        .reindeer-bob {
          animation: reindeer-bounce 0.7s ease-in-out infinite;
        }

        .reindeer-delay {
          animation-delay: -0.2s;
        }

        .reindeer-delay-two {
          animation-delay: -0.4s;
        }

        .santa-arm {
          transform-origin: 66px 67px;
          animation: santa-wave 0.8s ease-in-out infinite alternate;
        }

        .santa-sparkles {
          animation: santa-twinkle 0.7s ease-in-out infinite alternate;
        }

        @keyframes santa-cross-screen {
          0% {
            transform: translate3d(-110%, 50px, 0) rotate(-5deg);
          }

          25% {
            transform: translate3d(10vw, -10px, 0) rotate(2deg);
          }

          50% {
            transform: translate3d(40vw, 25px, 0) rotate(-3deg);
          }

          75% {
            transform: translate3d(75vw, -30px, 0) rotate(2deg);
          }

          100% {
            transform: translate3d(110vw, -100px, 0) rotate(-6deg);
          }
        }

        @keyframes santa-float {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-12px);
          }
        }

        @keyframes reindeer-gallop {
          from {
            transform: rotate(-24deg);
          }

          to {
            transform: rotate(24deg);
          }
        }

        @keyframes reindeer-bounce {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes santa-wave {
          from {
            transform: rotate(-8deg);
          }

          to {
            transform: rotate(-30deg);
          }
        }

        @keyframes santa-twinkle {
          from {
            opacity: 0.35;
          }

          to {
            opacity: 1;
          }
        }

        @media (max-width: 640px) {
          .santa-flight {
            top: 30%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .santa-flight-overlay {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
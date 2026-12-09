export function BasketArt({ pantry = false, instance = "hero" }) {
  const id = `basket-${instance}`;
  return (
    <svg
      className="ajo-art"
      viewBox="0 0 600 460"
      role="img"
      aria-label={
        pantry
          ? "Illustration of pantry provisions in a woven basket"
          : "Illustration of a woven basket filled with food provisions"
      }
    >
      <defs>
        <pattern
          id={`${id}-weave`}
          width="24"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <rect width="24" height="20" fill="#c88d43" />
          <path d="M0 4h24M0 14h24" stroke="#edba70" strokeWidth="6" />
          <path
            d="M6 0v20M18 0v20"
            stroke="#9a602c"
            strokeWidth="2"
            opacity=".6"
          />
        </pattern>
        <linearGradient id={`${id}-sack`} x1="0" x2="1">
          <stop stopColor="#dfbb87" />
          <stop offset=".48" stopColor="#f3d9a7" />
          <stop offset="1" stopColor="#b78651" />
        </linearGradient>
        <linearGradient id={`${id}-oil`} x1="0" x2="1">
          <stop stopColor="#b87516" />
          <stop offset=".45" stopColor="#ffd068" />
          <stop offset="1" stopColor="#d08b20" />
        </linearGradient>
        <clipPath id={`${id}-basket`}>
          <path d="M103 294Q300 278 497 294L461 407Q300 448 139 407Z" />
        </clipPath>
      </defs>
      <ellipse
        cx="300"
        cy="430"
        rx="211"
        ry="15"
        fill="#15291c"
        opacity=".18"
      />
      <path
        d="M108 304C110 143 179 95 300 95S490 143 492 304"
        fill="none"
        stroke="#9c632d"
        strokeWidth="22"
      />
      <path
        d="M108 304C110 143 179 95 300 95S490 143 492 304"
        fill="none"
        stroke="#e7b46e"
        strokeWidth="13"
        strokeDasharray="5 4"
      />
      <ellipse cx="300" cy="302" rx="197" ry="45" fill="#825127" />
      <g transform="rotate(-9 224 225)">
        <path
          d="M161 108 175 89 189 99 205 89 220 99 239 89 255 99 269 89 283 110 295 306Q223 333 149 306Z"
          fill={`url(#${id}-sack)`}
          stroke="#a97744"
          strokeWidth="2"
        />
        <path d="M172 117h99M166 125h111" stroke="#ad7e4f" strokeWidth="2" />
        <rect x="165" y="155" width="111" height="108" rx="3" fill="#f7ead0" />
        <path d="M165 173h111M165 247h111" stroke="#ab6539" strokeWidth="3" />
        <text
          x="220"
          y="194"
          textAnchor="middle"
          fill="#315642"
          fontSize="12"
          fontWeight="700"
          letterSpacing="2"
        >
          AJOBASKET
        </text>
        <text
          x="220"
          y="226"
          textAnchor="middle"
          fill="#315642"
          fontSize="29"
          fontFamily="Georgia,serif"
          fontWeight="bold"
        >
          {pantry ? "BEANS" : "RICE"}
        </text>
        <path
          d="M198 237q22-17 44 0"
          stroke="#a56b38"
          strokeWidth="2"
          fill="none"
        />
      </g>
      <g transform="rotate(8 365 220)">
        <rect x="343" y="89" width="46" height="24" rx="4" fill="#385d3b" />
        <path
          d="M349 112h34v30q0 12 18 23t14 39v101q0 16-16 16h-66q-16 0-16-16V204q-4-28 14-39t18-23Z"
          fill={`url(#${id}-oil)`}
          stroke="#a06d25"
          strokeWidth="2"
        />
        <path
          d="M330 187h72M330 194h72M330 201h72"
          stroke="#f5c557"
          strokeWidth="3"
        />
        <rect x="319" y="215" width="94" height="65" fill="#f8edce" />
        <text
          x="366"
          y="238"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="#315642"
        >
          COOKING
        </text>
        <text
          x="366"
          y="261"
          textAnchor="middle"
          fontSize="22"
          fontFamily="Georgia,serif"
          fill="#315642"
        >
          Oil
        </text>
      </g>
      <g fill="#477447">
        <path d="M430 288Q385 206 416 174Q450 203 448 276Z" />
        <path d="M440 284Q439 184 490 165Q491 227 456 288Z" />
        <path d="M447 288Q491 221 528 231Q506 280 460 298Z" />
      </g>
      <path
        d="M448 287 420 190M449 289 483 181M450 292 513 240"
        stroke="#9dae65"
        strokeWidth="2"
        fill="none"
      />
      <g transform="rotate(-7 124 278)">
        <rect x="89" y="229" width="70" height="93" rx="7" fill="#eac77a" />
        <rect x="94" y="240" width="60" height="56" rx="2" fill="#ad5839" />
        <text
          x="124"
          y="263"
          textAnchor="middle"
          fontSize="10"
          fill="#fff0ce"
          fontWeight="700"
        >
          PANTRY
        </text>
        <text x="124" y="278" textAnchor="middle" fontSize="10" fill="#fff0ce">
          STAPLES
        </text>
      </g>
      <g>
        <circle cx="278" cy="299" r="32" fill="#b54430" />
        <circle cx="324" cy="289" r="37" fill="#cb5739" />
        <circle cx="373" cy="307" r="30" fill="#a83b2b" />
        <path
          d="m308 254 14 12 19-8-10 15 9 9-17-4-15 5 7-14Z"
          fill="#46663b"
        />
        <path d="m265 268 13 10 14-7-6 12 6 8-14-3-12 4 6-11Z" fill="#46663b" />
      </g>
      <path
        d="M103 294Q300 278 497 294L461 407Q300 448 139 407Z"
        fill={`url(#${id}-weave)`}
        stroke="#8e5829"
        strokeWidth="3"
      />
      <g
        clipPath={`url(#${id}-basket)`}
        fill="none"
        stroke="#f2cb90"
        strokeWidth="3"
        opacity=".7"
      >
        <path d="M90 320Q300 369 510 320M90 347Q300 396 510 347M90 374Q300 423 510 374M90 401Q300 450 510 401" />
      </g>
      <path
        d="M103 296Q300 350 497 296"
        fill="none"
        stroke="#875025"
        strokeWidth="19"
        strokeLinecap="round"
      />
      <path
        d="M103 294Q300 348 497 294"
        fill="none"
        stroke="#e4af63"
        strokeWidth="11"
        strokeDasharray="5 3"
        strokeLinecap="round"
      />
      <rect x="251" y="353" width="98" height="45" rx="5" fill="#315642" />
      <text
        x="300"
        y="380"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill="#f7efdb"
      >
        ajo<tspan fill="#e4b56a">basket</tspan>
      </text>
    </svg>
  );
}

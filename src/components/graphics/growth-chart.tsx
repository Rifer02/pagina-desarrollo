export default function GrowthChart() {
  return (
    <svg
      viewBox="0 0 800 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
    >
      <defs>
        {/* Fondo oscuro */}
        <linearGradient id="bgGradient" x1="0" y1="0" x2="800" y2="450">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>

     
        <animate
          attributeName="stroke-dashoffset"
          from="1000"
          to="0"
          dur="2.5s"
          fill="freeze"
          calcMode="spline"
          keySplines="0.4 0 0.2 1"
        />

        {/* Glow */}
        <filter
          id="glow"
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >
          <feGaussianBlur stdDeviation="10" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Gradient línea */}
        <linearGradient
          id="lineGradient"
          x1="0"
          y1="400"
          x2="800"
          y2="80"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>

        {/* Gradient área */}
        <linearGradient
          id="areaGradient"
          x1="400"
          y1="120"
          x2="400"
          y2="450"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#38BDF8" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Glow fondo */}
      <circle
        cx="650"
        cy="120"
        r="180"
        fill="#38BDF8"
        opacity="0.08"
        filter="url(#glow)"
      />

      {/* Área */}
      <path
        d="
          M0 400
          L150 320
          C250 280 300 380 400 300
          C500 220 550 250 650 150
          L800 80
          V450
          H0 Z
        "
        fill="url(#areaGradient)"
      />

      {/* Línea principal */}
      <path
        d="
          M0 400
          L150 320
          C250 280 300 380 400 300
          C500 220 550 250 650 150
          L800 80
        "
        stroke="url(#lineGradient)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#glow)"
        pathLength="1000"
        strokeDasharray="1000"
        strokeDashoffset="1000"
      >
       <animate
          attributeName="stroke-dashoffset"
          values="1000; 0; 1000" // Va de 1000 a 0 y vuelve a 1000
          dur="8s"               // Aumentamos el tiempo porque hace el doble de recorrido
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" // Splines para ambos tramos
        />

      </path>

      {/* Punto 1 */}
      <circle cx="150" cy="320" r="5" fill="#38BDF8">
        <animate
          attributeName="opacity"
          values="0;1"
          dur="1s"
          begin="0.5s"
          fill="freeze"
        />
      </circle>

      {/* Punto 2 */}
      <circle cx="400" cy="300" r="5" fill="#60A5FA">
        <animate
          attributeName="opacity"
          values="0;1"
          dur="1s"
          begin="1s"
          fill="freeze"
        />
      </circle>

      {/* Punto 3 */}
      <circle cx="650" cy="150" r="6" fill="#7DD3FC">
        <animate
          attributeName="opacity"
          values="0;1"
          dur="1s"
          begin="1.5s"
          fill="freeze"
        />
      </circle>

      {/* Nodo final */}
      <circle
        cx="800"
        cy="80"
        r="8"
        fill="#BAE6FD"
        filter="url(#glow)"
      >
        <animate
          attributeName="r"
          values="8;11;8"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>

      {/* Texto arriba de la línea */}
      <text x="400" y="30" textAnchor="middle" fill="#38BDF8" fontSize="24" fontWeight="bold">Haz crecer tu negocio</text>
    </svg>
  );
}
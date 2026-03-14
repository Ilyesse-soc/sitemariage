'use client'
import { motion } from 'framer-motion'

interface MirrorProps {
  prenom1?: string
  prenom2?: string
  texte?: string
  couleur?: 'noir' | 'dore' | 'argent'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  animate?: boolean
  className?: string
}

const couleurMap = {
  noir: '#2C2420',
  dore: '#C9A84C',
  argent: '#9CA3AF',
}

const sizeMap = {
  sm: 200,
  md: 300,
  lg: 400,
  xl: 500,
}

export default function MirrorVisual({
  prenom1 = 'Prénom 1',
  prenom2 = 'Prénom 2',
  texte = 'Nous vous avons créés par paires',
  couleur = 'dore',
  size = 'lg',
  animate = true,
  className = '',
}: MirrorProps) {
  const dim = sizeMap[size]
  const textColor = couleurMap[couleur]
  const cx = dim / 2
  const cy = dim / 2
  const r = dim / 2 - 8

  return (
    <motion.div
      className={`relative ${className}`}
      animate={animate ? { y: [0, -8, 0] } : {}}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg
        width={dim}
        height={dim}
        viewBox={`0 0 ${dim} ${dim}`}
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_20px_60px_rgba(201,168,76,0.25)]"
      >
        <defs>
          {/* Gradient miroir */}
          <radialGradient id="mirrorGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="30%" stopColor="#FAF5EC" stopOpacity="1" />
            <stop offset="60%" stopColor="#F5EDD8" stopOpacity="1" />
            <stop offset="100%" stopColor="#EDE0C4" stopOpacity="1" />
          </radialGradient>

          {/* Reflet lumineux */}
          <linearGradient id="shineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.8" />
            <stop offset="50%" stopColor="white" stopOpacity="0" />
            <stop offset="100%" stopColor="white" stopOpacity="0.1" />
          </linearGradient>

          {/* Bordure dorée */}
          <linearGradient id="goldBorder" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8D5A3" />
            <stop offset="25%" stopColor="#C9A84C" />
            <stop offset="50%" stopColor="#E8D5A3" />
            <stop offset="75%" stopColor="#A07830" />
            <stop offset="100%" stopColor="#E8D5A3" />
          </linearGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath id="circleClip">
            <circle cx={cx} cy={cy} r={r - 4} />
          </clipPath>
        </defs>

        {/* Ombre portée */}
        <ellipse
          cx={cx}
          cy={dim - 16}
          rx={r * 0.7}
          ry={8}
          fill="rgba(201,168,76,0.15)"
        />

        {/* Cercle principal miroir */}
        <circle cx={cx} cy={cy} r={r} fill="url(#mirrorGrad)" />

        {/* Bordure dorée externe */}
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke="url(#goldBorder)"
          strokeWidth={size === 'sm' ? 3 : 5}
        />

        {/* Bordure intérieure fine */}
        <circle
          cx={cx} cy={cy} r={r - 10}
          fill="none"
          stroke="#C9A84C"
          strokeWidth={0.5}
          opacity={0.4}
        />

        {/* Petites étoiles décoratives sur le bord */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
          const rad = (angle * Math.PI) / 180
          const x = cx + (r - 4) * Math.cos(rad)
          const y = cy + (r - 4) * Math.sin(rad)
          return (
            <circle key={angle} cx={x} cy={y} r={2} fill="#C9A84C" opacity={0.6} />
          )
        })}

        {/* Décor floral — couronne de fleurs stylisées */}
        <g clipPath="url(#circleClip)" opacity={0.85}>
          {/* Branche gauche */}
          <path
            d={`M ${cx - r * 0.55} ${cy - r * 0.05} Q ${cx - r * 0.45} ${cy - r * 0.35} ${cx - r * 0.15} ${cy - r * 0.35}`}
            fill="none"
            stroke="#D4A5A0"
            strokeWidth={1.5}
          />
          <path
            d={`M ${cx - r * 0.55} ${cy - r * 0.05} Q ${cx - r * 0.45} ${cy + r * 0.15} ${cx - r * 0.2} ${cy + r * 0.2}`}
            fill="none"
            stroke="#D4A5A0"
            strokeWidth={1.5}
          />

          {/* Branche droite */}
          <path
            d={`M ${cx + r * 0.55} ${cy - r * 0.05} Q ${cx + r * 0.45} ${cy - r * 0.35} ${cx + r * 0.15} ${cy - r * 0.35}`}
            fill="none"
            stroke="#D4A5A0"
            strokeWidth={1.5}
          />
          <path
            d={`M ${cx + r * 0.55} ${cy - r * 0.05} Q ${cx + r * 0.45} ${cy + r * 0.15} ${cx + r * 0.2} ${cy + r * 0.2}`}
            fill="none"
            stroke="#D4A5A0"
            strokeWidth={1.5}
          />

          {/* Fleurs décoratives */}
          {[
            [cx - r * 0.45, cy - r * 0.3],
            [cx - r * 0.35, cy - r * 0.42],
            [cx + r * 0.45, cy - r * 0.3],
            [cx + r * 0.35, cy - r * 0.42],
            [cx, cy - r * 0.48],
            [cx - r * 0.2, cy + r * 0.18],
            [cx + r * 0.2, cy + r * 0.18],
          ].map(([fx, fy], i) => (
            <g key={i}>
              {[0, 60, 120, 180, 240, 300].map((a) => {
                const rad = (a * Math.PI) / 180
                const petalSize = size === 'sm' ? 4 : 6
                return (
                  <ellipse
                    key={a}
                    cx={fx + petalSize * Math.cos(rad)}
                    cy={fy + petalSize * Math.sin(rad)}
                    rx={petalSize * 0.8}
                    ry={petalSize * 0.5}
                    transform={`rotate(${a}, ${fx + petalSize * Math.cos(rad)}, ${fy + petalSize * Math.sin(rad)})`}
                    fill="#F2DEDA"
                    opacity={0.8}
                  />
                )
              })}
              <circle cx={fx} cy={fy} r={size === 'sm' ? 2 : 2.5} fill="#E8C4C0" />
            </g>
          ))}

          {/* Strass / brillants */}
          {[
            [cx - r * 0.6, cy + r * 0.15],
            [cx + r * 0.6, cy + r * 0.15],
            [cx - r * 0.15, cy - r * 0.52],
            [cx + r * 0.15, cy - r * 0.52],
            [cx - r * 0.38, cy + r * 0.32],
            [cx + r * 0.38, cy + r * 0.32],
          ].map(([sx, sy], i) => (
            <g key={i} filter="url(#glow)">
              <circle cx={sx} cy={sy} r={size === 'sm' ? 2 : 3} fill="#C9A84C" opacity={0.7} />
              <circle cx={sx} cy={sy} r={size === 'sm' ? 1 : 1.5} fill="white" opacity={0.9} />
            </g>
          ))}
        </g>

        {/* Zone boîtes à alliances */}
        <g clipPath="url(#circleClip)">
          {/* Boîte gauche */}
          <rect
            x={cx - r * 0.55}
            y={cy + r * 0.12}
            width={r * 0.32}
            height={r * 0.28}
            rx={3}
            fill="white"
            stroke="#C9A84C"
            strokeWidth={0.8}
            opacity={0.9}
          />
          <text
            x={cx - r * 0.39}
            y={cy + r * 0.28}
            textAnchor="middle"
            fontSize={size === 'sm' ? 6 : 8}
            fill={textColor}
            fontFamily="Playfair Display, serif"
            opacity={0.8}
          >
            ◇
          </text>

          {/* Boîte droite */}
          <rect
            x={cx + r * 0.23}
            y={cy + r * 0.12}
            width={r * 0.32}
            height={r * 0.28}
            rx={3}
            fill="white"
            stroke="#C9A84C"
            strokeWidth={0.8}
            opacity={0.9}
          />
          <text
            x={cx + r * 0.39}
            y={cy + r * 0.28}
            textAnchor="middle"
            fontSize={size === 'sm' ? 6 : 8}
            fill={textColor}
            fontFamily="Playfair Display, serif"
            opacity={0.8}
          >
            ◇
          </text>
        </g>

        {/* Prénoms */}
        <text
          x={cx}
          y={cy - r * 0.05}
          textAnchor="middle"
          fontSize={size === 'sm' ? 11 : size === 'md' ? 14 : 18}
          fill={textColor}
          fontFamily="Playfair Display, serif"
          fontStyle="italic"
          fontWeight="500"
          filter="url(#glow)"
        >
          {prenom1} & {prenom2}
        </text>

        {/* Petits tirets décoratifs */}
        <line x1={cx - 30} y1={cy + r * 0.07} x2={cx + 30} y2={cy + r * 0.07} stroke={textColor} strokeWidth={0.5} opacity={0.4} />

        {/* Texte personnalisé */}
        <text
          x={cx}
          y={cy + r * 0.14}
          textAnchor="middle"
          fontSize={size === 'sm' ? 5 : 7}
          fill={textColor}
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontStyle="italic"
          opacity={0.7}
        >
          {texte && texte.length > 45 ? texte.substring(0, 45) + '…' : texte}
        </text>

        {/* Reflet lumineux en haut à gauche */}
        <ellipse
          cx={cx - r * 0.3}
          cy={cy - r * 0.3}
          rx={r * 0.35}
          ry={r * 0.2}
          fill="url(#shineGrad)"
          transform={`rotate(-30, ${cx - r * 0.3}, ${cy - r * 0.3})`}
        />

        {/* Petit reflet secondaire */}
        <ellipse
          cx={cx + r * 0.35}
          cy={cy - r * 0.4}
          rx={r * 0.08}
          ry={r * 0.04}
          fill="white"
          opacity={0.5}
        />
      </svg>
    </motion.div>
  )
}

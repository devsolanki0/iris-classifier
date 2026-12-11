import { SPECIES_META } from '../constants/iris';

function normalize(value, min, max) {
  return Math.max(0, Math.min(1, (value - min) / (max - min)));
}

export default function IrisIllustration({ values, species }) {
  const theme = SPECIES_META[species] || SPECIES_META.setosa;

  const sepalLen = normalize(values['sepal length (cm)'], 4.3, 7.9);
  const sepalWid = normalize(values['sepal width (cm)'], 2.0, 4.4);
  const petalLen = normalize(values['petal length (cm)'], 1.0, 6.9);
  const petalWid = normalize(values['petal width (cm)'], 0.1, 2.5);

  const sepalRy = 18 + sepalLen * 18;
  const sepalRx = 8 + sepalWid * 9;
  const sepalOffset = 22 + sepalLen * 12;

  const petalRy = 10 + petalLen * 22;
  const petalRx = 5 + petalWid * 11;
  const petalOffset = 14 + petalLen * 13;

  const angles = [0, 120, 240];

  return (
    <div
      className="iris-visual"
      style={{
        backgroundColor: theme.softBg,
        borderColor: theme.border,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 160 160" className="iris-svg">
        <circle cx="80" cy="80" r="64" fill="#FFFFFF" fillOpacity="0.65" />

        {/* Outer Sepals */}
        {angles.map((angle) => (
          <ellipse
            key={`sepal-${angle}`}
            cx="80"
            cy={80 - sepalOffset}
            rx={sepalRx}
            ry={sepalRy}
            fill={theme.accent}
            fillOpacity="0.16"
            stroke={theme.accent}
            strokeOpacity="0.45"
            strokeWidth="1.25"
            transform={`rotate(${angle} 80 80)`}
            className="iris-part"
          />
        ))}

        {/* Inner Petals */}
        {angles.map((angle) => (
          <ellipse
            key={`petal-${angle}`}
            cx="80"
            cy={80 - petalOffset}
            rx={petalRx}
            ry={petalRy}
            fill={theme.accent}
            fillOpacity="0.48"
            stroke={theme.accent}
            strokeOpacity="0.85"
            strokeWidth="1.25"
            transform={`rotate(${angle + 60} 80 80)`}
            className="iris-part"
          />
        ))}

        {/* Center Pistil */}
        <circle cx="80" cy="80" r="8" fill="#FFFFFF" stroke={theme.accent} strokeWidth="2" />
        <circle cx="80" cy="80" r="3.2" fill={theme.accent} />
      </svg>
    </div>
  );
}

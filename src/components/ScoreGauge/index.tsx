type ScoreGaugeProps = {
  score: number;
  color: string;
  label: string;
};

export const ScoreGauge = ({ score, color, label }: ScoreGaugeProps) => {
  return (
    <svg
      viewBox="0 0 200 125"
      className="score-gauge"
      role="img"
      aria-label={`${label}: ${score}%`}
    >

      <path
        d="M 20 100 A 80 80 0 0 1 180 100"
        fill="none"
        stroke="#e0e0e0"
        strokeWidth="13"
        strokeLinecap="round"
      />

      <path
        d="M 20 100 A 80 80 0 0 1 180 100"
        fill="none"
        stroke={color}
        strokeWidth="13"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray={`${score} 100`}
        className="score-arc"
      />


      <text
        x="100"
        y="83"
        textAnchor="middle"
        fontSize="34"
        fontWeight="bold"
        fill="currentColor"
      >
        {score}%
      </text>


      <text
        x="100"
        y="104"
        textAnchor="middle"
        fontSize="13"
        fill="currentColor"
      >
        {label}
      </text>
    </svg>
  );
};
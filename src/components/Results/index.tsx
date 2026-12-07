import './results.css';
import questions from '../../questions.json';
import { Naughty } from '../Naughty';
import { Nice } from '../Nice';
import { Confused } from '../Confused';

type ResultsProps = {
  score: number;
};

export const Results = ({ score }: ResultsProps) => {
  const maxScore = questions.length * 2;

  const naughtyPercentage = Math.round(
    (score / maxScore) * 100
  );

  const nicePercentage = 100 - naughtyPercentage;

  if (score === maxScore / 2) {
    return <Confused />;
  }

  if (score > maxScore / 2) {
    return <Naughty percentage={naughtyPercentage} />;
  }

  return <Nice percentage={nicePercentage} />;
};
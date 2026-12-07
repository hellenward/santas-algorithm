import './nice.css';
import { ScoreGauge } from '../ScoreGauge';

type NiceProps = {
  percentage: number;
};

export const Nice = ({percentage}: NiceProps) => {
        return (
        <>
            <div className="nice-title">NICE LIST CONFIRMED</div>
            <ScoreGauge color='#48c980' score={percentage} label="Niceness" />
            <h3>Congratulations! You are statistically delightful.</h3>
            <p>Following an extensive analysis of your moral fibre, Santa's Algorithm has determined that you are eligible for Christmas presents.</p>
            <hr className="dividing-line" />
            <div className="table">
                <ul>
                    <li>Present eligibility: Approved</li>
                    <li>Coal allocation: 0kg</li>
                    <li>Elf intervention required: No</li>
                    <li>Smugness allowance: 36 hours</li>
                </ul>
            </div>
            <hr className="dividing-line" />
            <p className="appeal">Santa reserves the right to revoke this status at any time, particularly during competitive board games.</p>
        </>
    )
}
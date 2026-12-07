import './naughty.css'
import { ScoreGauge } from '../ScoreGauge';

export const Naughty = ({percentage}) => {
    return (
        <>
            <div className="naughty-title">NAUGHTY LIST CONFIRMED</div>
            <ScoreGauge className="score-gauge" color='#c94848' score={percentage} label="Naughtiness" />
            <h3>Where do we even begin?</h3>
            <p>Your results have been flagged by our automated naughtiness detection system. An elf has been assigned to your case and is currently re-assessing all their career choices.</p>
            <hr className="dividing-line" />
            <div className="table">
                <ul>
                    <li>Present eligibility: Suspended</li>
                    <li>Coal allocation: 14kg</li>
                    <li>Elf intervention required: Urgent</li>
                    <li>Likelihood of redemption: Negligible</li>
                </ul>
            </div>
            <hr className="dividing-line" />
            <p className="appeal">If you believe you have achieved this result in error, please submit an appeal in writing. Current processing time is 6-8 Christmasses</p>
        </>
    )
}
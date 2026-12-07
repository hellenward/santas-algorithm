import './confused.css';
import { WarningIcon } from './warning';


export const Confused = () => {
    return (
        <>
            <WarningIcon />
            <div className="confused-title">ERROR 418: ELF CONFUSED!</div>
            <h3>Unable to determine moral alignment</h3>
            <p>Santa's Algorithm has encountered an unexpected level of moral complexity. You appear to be simultaneously naughty and nice, a scenario our developers failed to anticipate.</p>
            <p>Please remain calm. An elf has been notified</p>
            <hr className="dividing-line" />
            <div className="table">
                <ul>
                    <li>Niceness rating: undefined</li>
                    <li>Naughtiness rating: undefined</li>
                    <li>Present eligibility: undefined</li>
                    <li>Elf confidence: the elves are screaming</li>
                    <li>Developer notified: currently on annual leave</li>
                </ul>
            </div>
            <hr className="dividing-line" />
            <div className="error-box">
                Uncaught MoralAmbiguityExceptionat santa.makeJudgement()at christmas.processHuman()at elf.panic()
            </div>
        </>
    )
}
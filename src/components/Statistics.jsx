import css from '../modules/Feedback.module.css'
export default function Statistics({good, neutral, bad, total, positiveProcent}){
    return(
        <>
        <h2 className={css.title}>Statistics</h2>
        <ul className={css.list}>
            <li>
                <p>Good: {good}</p>
            </li>
            <li>
                <p>Neutral: {neutral}</p>
            </li>
            <li>
                <p>Bad: {bad}</p>
            </li>
            <li>
                <p>Total: {total}</p>
            </li>
            <li>
                <p>Positive coments: {positiveProcent}%</p>
            </li>
        </ul>
        </>
    )
}
import { useEffect, useState } from "react";
import Statistics from "./Statistics";
import css from '../modules/Feedback.module.css'
export default function Feedbeack(){
    const [good, setGood] = useState(0);
    const [neutral, setNeutral] = useState(0);
    const [bad, setBad] = useState(0);
    const [total, setTotal] = useState(0)
    const [positiveProcent, setPositiveProcent] = useState(0)

    useEffect(() =>{
        setTotal(good + neutral + bad)
         setPositiveProcent(Math.round((good * 100) / total))
        console.log((good * 100))
        console.log(total)
        console.log((good * 100) / total)
        console.log(Math.round((good * 100) / total))
        if(total === 0){
            setPositiveProcent(0)
        }
    }, [good, neutral, bad, total])

    return(
        <>
        <h2 className={css.title}>Please leave feedback</h2>
        <div className={css.construction_div}>
        <button className={css.button} onClick={() => setGood(good + 1)}>good</button>
        <button className={css.button} onClick={() => setNeutral(neutral + 1)}>neutral</button>
        <button className={css.button} onClick={() => setBad(bad + 1)}>bad</button>
        </div>
        <Statistics good={good} bad={bad} neutral={neutral} total={total} positiveProcent={positiveProcent}/>
        </>
    )
}
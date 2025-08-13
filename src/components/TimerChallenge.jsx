import { useRef, useState } from "react";
import ResultModal from "./ResultModal";

export default function TimerChallenge({title,targetTime}){
    const timer= useRef()
    const dialog=useRef()
    const [started,setStarted]=useState(false)
    const [expired,setExpired]=useState(false)
    function handleStart(){
        timer.current=setTimeout(()=>{
            
            setExpired(true)
            dialog.current.open()
        }, targetTime*1000);
        setStarted(true)
    }
    function handleStop(){
        clearTimeout(timer.current)
        dialog.current.showModal();

    }
    //here refs is usefull to get which timer we are pointing to
    return(
        <>

        <ResultModal ref={dialog} targetTime={targetTime} result={expired ? 'lost' : 'won'}/>
        <section className="challenge">
            <h2>{title}</h2>

            <p className="challenge-time">
                {targetTime} second{targetTime>1?'s':''}
            </p>
            <p>
                <button onClick={started? handleStop: handleStart}>
                    {started? 'stop': 'start'} challenge 
                </button>
            </p>
            <p className={started? 'active': undefined}>
                {started? "Time is Running": "Timer Inactive"}
            </p>
        </section>
        </>
    )
}
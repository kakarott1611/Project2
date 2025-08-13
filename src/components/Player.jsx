import { useState ,useRef} from "react";
export default function Player() {

  const playerName = useRef()
  const[enteredPalyerName, setPlayerName]=useState(null)
  // const[submitted,setSubmitted]=useState(false)
  // function handleName(event){
  //   setSubmitted(false)// so that name doesnt changes aftr every key stroke
  //   setPlayerName(event.target.value)
  // }
  function handleClick(){
    setPlayerName(playerName.current.value)
    playerName.current.value=''
  }
  return (
    <section id="player">
      <h2>Welcome {enteredPalyerName ? enteredPalyerName: 'Unknown'}</h2>
      <p>
        <input 
        ref={playerName}
        type="text" 
        //onChange={handleName} value={enteredPalyerName}
        />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}

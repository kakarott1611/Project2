import { useImperativeHandle,useRef } from "react"
export default function ResultModal({ref, result,targetTime}){
    const dialog=useRef()
    useImperativeHandle(ref, ()=>{
        return{
            open(){
                dialog.current.showModal()
            }
        }
    })
    return(
        <dialog ref={dialog} className="result-modal" >
            <h2>you {result}</h2>
            <p>
                target time was <strong>{targetTime} seconds.</strong>
            </p>
            <p>
                you stopped with <strong>x seconds left</strong>
            </p>
            <form method="dialog">
                <button>Close</button>
            </form>
        </dialog>
    )
}
//And then below that I'll add a form,
// where I set the method to dialog
// which is something that's built into
// native HTML and supported by modern browsers.
// So not React specific because if you add a form like this
// with the method set to dialog,
// inside of a dialogue, a button that submits the form
// like this close button,
// will close this dialogue
// without any extra JavaScript or anything like that required.
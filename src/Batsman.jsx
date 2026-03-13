import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0);
    const [mgs, setMgs] = useState("")
    const [sixs, setSixs] = useState(0)
    const [four, setFours] = useState(0)

    const handleSingle = () => {
        const updateRuns = runs + 1;
        setRuns(updateRuns);
    }

    const handleFour = () =>{
        const updateRuns = runs + 4;
        const upadateFour = four + 1;
        setFours(upadateFour);
        setRuns(updateRuns);
        
    }

    const handleSix = ()=>{
        const updateRuns = runs + 6;
        const updateSixs = sixs + 1;
        setRuns(updateRuns);
        setMgs(updateRuns);
        setSixs(updateSixs);
    }
    return(
        <div>
            <h3>Batsman: Bangladesh</h3>
            <p><small>Six:{sixs}</small></p>
            <p><small>Four:{four}</small></p>
            {
                runs > 50 && <p>Your Haf Scencury is Done</p>
            }
            {
                mgs >= 6 && <p>WOW Nice Short</p>
            }
            <h2>Score: {runs}</h2>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}
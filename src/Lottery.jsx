import { useState } from "react";

import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";


export default function Lottery({n, winningSum}){
    let [ticket, setTicket] = useState(genTicket(n));
    let isWinning = sum(ticket) === winningSum;

    let buyTicket = () => {
        setTicket(genTicket(n));
    }

    return (
        <div>
            <h1>Lottery Game!</h1>
            <Ticket ticket={ticket}/>
            <br />
            <button onClick={buyTicket}>Buy a Ticket</button>
             <br />
            <h3>{isWinning && "Congratulations, You Won!"}</h3>
        </div>
    )
}
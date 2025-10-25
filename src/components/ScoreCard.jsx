import React from "react";

function Scoreboard({Score,bestScore}){
    return(
        <div className="Scoreboard">
            <h2>Score: {Score}</h2>
            <h2>Best Score: {bestScore}</h2>
        </div>
    )
}
export default Scoreboard;
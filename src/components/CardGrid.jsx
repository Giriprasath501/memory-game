import React from "react";
import Card from "./Card";
function CardGrid({cards, onCardClick}){
    return(
        <div className="card-grid">
          {cards.map((c) =>
          <Card key={c.id} card={c} onClick={onCardClick} />
          )}
        </div>
    )
}
export default CardGrid;
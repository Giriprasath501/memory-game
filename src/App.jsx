import { useEffect, useState } from 'react'
import Card from './components/Card'
import CardGrid from './components/CardGrid'
import Scoreboard from './components/ScoreCard'
import './App.css'

function App() {
  const [cards, setCards] = useState([]);
  const [Score, setScore] = useState(0);
  const [bestScore, setbestScore] = useState(0);
  const [clicked, setclicked] = useState([]);

  useEffect(()=>{
    async function fetchPokemon(){
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=12");
      const data = await response.json();

      const detailed = await Promise.all(
        data.results.map(async (p) =>{
          const res = await fetch(p.url);
          const pokemon = await res.json();
          console.log(pokemon.sprites.other["official-artwork"].front_default);

          return{
            id:pokemon.id,
            name: pokemon.name,
            image: pokemon.sprites.other["official-artwork"].front_default,
          };
        })
      );
      setCards(detailed);
    }
    fetchPokemon();
  },[]);

  function shuffleCards(array){
    const newArray = [...array];
    for(let i=newArray.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [newArray[i],newArray[j]]=[newArray[j],newArray[i]]
    }
    return newArray
  }

  function handleCardclick(id){
    if(clicked.includes(id)){
      setScore(0);
      setclicked([]);
    }
    else{
      const newscore = Score+1;
      setScore(newscore);
      setclicked([...clicked,id])
      if(newscore>bestScore) setbestScore(newscore);
    }
    setCards(shuffleCards(cards));
  }


  return (
    <div className='app'>
      <h1>Memory Game</h1>
      <Scoreboard Score={Score} bestScore={bestScore} />
      <CardGrid cards={cards} onCardClick={handleCardclick} />
    </div>
  )
}

export default App

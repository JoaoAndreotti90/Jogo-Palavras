import './App.css';
import { useCallback, useEffect, useState } from 'react';
import { wordsList } from "./data/word"
import StartScreen from './components/StartScreen';
import Game from './components/Game';
import GameOver from './components/GameOver';

const stages = [
  { id: 1, name: "start" },
  { id: 2, name: "game" },
  { id: 3, name: "end" },
]

const guessesQty = 3

function App() {
  const [gameStage, setGameStage] = useState(stages[0].name)
  const [words] = useState(wordsList)

  const [pickedWord, setPickedWord] = useState("")
  const [pickedCategory, setPickedCategory] = useState("")
  const [letters, setLetters] = useState([])

  const[guessedLetters, setGuessedLetters] = useState([])
  const[wronLetters, setWronLetters] = useState([])
  const[guesses, setGuesses] = useState(guessesQty)
  const[score, setScore] = useState(0)

  const pickWordAndCategory = useCallback(() => {
    const categories = Object.keys(words); // Adicionado ;
    const category = categories[Math.floor(Math.random() * Object.keys(categories).length)];


    const word = words[category][Math.floor(Math.random() * words[category].length)]

    return {word, category}
  }, [words])

  const startGame = useCallback(() => {
    clearLetterStates()

   const{word, category} = pickWordAndCategory()

   let wordLetters = word.split("")

    wordLetters = wordLetters.map((l) => l.toLowerCase())

    setPickedWord(word)
    setPickedCategory(category)
    setLetters(wordLetters)

    setGameStage(stages[1].name)
  }, [pickWordAndCategory])

  const verificar = (letter) => {
     
    const normalizedLetter = letter.toLowerCase()

    if(guessedLetters.includes(normalizedLetter) || wronLetters.includes(normalizedLetter)){
      return
    }

    if(letters.includes(normalizedLetter)){
      setGuessedLetters((actualGuessedLetters) =>[
        ...actualGuessedLetters,normalizedLetter
      ])
    } else{
      setWronLetters((actualGuessedLetters) =>[
        ...actualGuessedLetters,normalizedLetter])

        setGuesses((actualGuesses) => actualGuesses -1)
    }
  }

  const clearLetterStates = () => {
    setGuessedLetters([])
    setWronLetters([])
  }
    
  useEffect(() => {
    if(guesses <= 0){

      clearLetterStates()
      setGameStage(stages[2].name)
    }
  }, [guesses])

  useEffect(()=>{
    const uniqueLetters = [... new Set (letters)]

    if(guessedLetters.length === uniqueLetters.length){
      setScore((actualScore) => actualScore += 100)

      startGame()
    }
  }, [guessedLetters, letters, startGame])

  const reiniciar = () => {
    setScore(0)
    setGuesses(guessesQty)
    setGameStage(stages[0].name)
  }

  return (
    <div className="App">
      {gameStage === "start" && <StartScreen startGame={startGame} />}
      {gameStage === "game" && <Game verificar={verificar} pickedWord={pickedWord} pickedCategory={pickedCategory} letters={letters} guessedLetters = {guessedLetters} wronLetters={wronLetters} guesses = {guesses} score={score}/>}
      {gameStage === "end" && <GameOver reiniciar={reiniciar} score={score}/>}
    </div>
  );
}

export default App;

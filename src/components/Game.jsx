import { useState, useRef } from "react"
import "./Game.css"

export const Game = ({ verificar, pickedWors, pickedCategory, letters, guessedLetters, wronLetters, guesses, score }) => {
    const [letter, setLetter] = useState("")
    const letterInputRef = useRef(null)

    const handleSubmit = (e) => {
        e.preventDefault()

        verificar(letter)
        setLetter("")

        letterInputRef.current.focus()
    }
    return (
        <div className="game">
            <p className="points">
                <span>Pontuação: {score}</span>
            </p>
            <h1>Adivinhe a palavra: </h1>
            <h3 className="tip">
                Dica sobre a palavra: <span>{pickedCategory}</span>
            </h3>
            <p>Você ainda tem {guesses} tentativa</p>
            <div className="wordContainer">
                {letters.map((letter, i) => (
                    guessedLetters.includes(letter) ? (
                        <span key={i} className="letter">{letter}</span>
                    ) : (
                        <span key={i} className="blankSquare"></span>
                    )
                ))}
            </div>
            <div className="letterConteiner">
                <p>Tente adivinhar uma letra da palavra:</p>
                <form onSubmit={handleSubmit}> 
                    <input type="text" name="letter" maxLength="1" required onChange={(e) => setLetter(e.target.value)} value={letter} ref={letterInputRef}></input>
                    <button>Jogar!</button>
                </form>
            </div>
            <div className="wrongLettersContainer">
                <p>Letras já utilizadas:</p>
                {wronLetters.map((letter, i) =>(
                    <span key={i}>{letter}, </span>
                ))}
            </div>
        </div>
    )
}

export default Game
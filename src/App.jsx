import { useState } from "react"
import { clsx } from "clsx"
import { languages } from "./languages"
import { getFarewellText, getRandomWord } from "./utils"
import Confetti from "react-confetti"

export default function AssemblyEndgame() {
    const [word, setWord] = useState(getRandomWord())
    const [lettersGuessed, setLettersGuessed] = useState([])

    const maxWrongGuesses = languages.length - 1
    const wrongGuesses = lettersGuessed.filter(l => !word.includes(l)).length
    const won = word.split("").every(l => lettersGuessed.includes(l))
    const lost = wrongGuesses >= maxWrongGuesses
    const gameOver = won || lost

    const lastGuess = lettersGuessed[lettersGuessed.length - 1]
    const lastWasWrong = lastGuess && !word.includes(lastGuess)

    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    function guessLetter(letter) {
        if (!lettersGuessed.includes(letter)) {
            setLettersGuessed([...lettersGuessed, letter])
        }
    }

    function newGame() {
        setWord(getRandomWord())
        setLettersGuessed([])
    }

    const langChips = languages.map((lang, i) => {
        const lostThisOne = i < wrongGuesses
        return (
            <span
                key={lang.name}
                className={`chip ${lostThisOne ? "lost" : ""}`}
                style={{ backgroundColor: lang.backgroundColor, color: lang.color }}
            >
                {lang.name}
            </span>
        )
    })

    const wordDisplay = word.split("").map((letter, i) => {
        const showIt = lost || lettersGuessed.includes(letter)
        const missed = lost && !lettersGuessed.includes(letter) ? "missed-letter" : ""
        return (
            <span key={i} className={missed}>
                {showIt ? letter.toUpperCase() : ""}
            </span>
        )
    })

    const keyboard = alphabet.split("").map(letter => {
        const alreadyGuessed = lettersGuessed.includes(letter)
        const correct = alreadyGuessed && word.includes(letter)
        const wrong = alreadyGuessed && !word.includes(letter)

        return (
            <button
                key={letter}
                className={clsx({ correct, wrong })}
                disabled={gameOver}
                aria-disabled={alreadyGuessed}
                aria-label={`Letter ${letter}`}
                onClick={() => guessLetter(letter)}
            >
                {letter.toUpperCase()}
            </button>
        )
    })

    const statusClass = clsx("game-status", {
        won,
        lost,
        farewell: !gameOver && lastWasWrong
    })

    function showStatus() {
        if (!gameOver && lastWasWrong) {
            const lostLang = languages[wrongGuesses - 1].name
            return <p className="farewell-message">{getFarewellText(lostLang)}</p>
        }

        if (won) {
            return (
                <>
                    <h2>You win!</h2>
                    <p>Well done!</p>
                </>
            )
        }

        if (lost) {
            return (
                <>
                    <h2>Game over!</h2>
                    <p>You lose! Better start learning Assembly</p>
                </>
            )
        }

        return null
    }

    return (
        <main>
            {won && <Confetti recycle={false} numberOfPieces={1000} />}

            <section aria-live="polite" role="status" className={statusClass}>
                {showStatus()}
            </section>

            <section className="language-chips">{langChips}</section>

            <section className="word">{wordDisplay}</section>

            <section className="sr-only" aria-live="polite" role="status">
                <p>
                    {lastGuess && word.includes(lastGuess)
                        ? `Correct! The letter ${lastGuess} is in the word.`
                        : `Sorry, the letter ${lastGuess} is not in the word.`}
                    {" You have " + maxWrongGuesses + " attempts left."}
                </p>
                <p>
                    Current word:{" "}
                    {word
                        .split("")
                        .map(l => (lettersGuessed.includes(l) ? l + "." : "blank."))
                        .join(" ")}
                </p>
            </section>

            <section className="keyboard">{keyboard}</section>

            {gameOver && (
                <button className="new-game" onClick={newGame}>
                    New Game
                </button>
            )}
        </main>
    )
}
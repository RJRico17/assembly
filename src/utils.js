import { words } from "./words"

export function getRandomWord() {
    return words[Math.floor(Math.random() * words.length)]
}

export function getFarewellText(language) {
    const messages = [
        `${language} is eliminated`,
        `${language} is eliminated`,
        `${language} is eliminated`,
        `${language} is eliminated`,
        `${language} is eliminated`,
        `${language} is eliminated`,
        `${language} is eliminated`,
        `${language} is eliminated`,
        `${language} is eliminated`,
        `${language} is eliminated`,
        `${language} is eliminated`,
        `${language} is eliminated`
    ]

    return messages[Math.floor(Math.random() * messages.length)]
}
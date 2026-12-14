export function fullJustify(words: string[], maxWidth: number): string[] {
    const justifiedText = []
    while (words.length !== 0) {
        let lineWordsLength = 0
        let i = 0
        for (; i < words.length && (lineWordsLength + words[i].length) < maxWidth + 1; i++) {
            lineWordsLength += words[i].length + 1
        }

        let lineWords = words.splice(0, i)

        if (words.length === 0) { // Last line
            const line = lineWords.join(' ')
            justifiedText.push(line + ' '.repeat(maxWidth - line.length))
            break;
        }

        const numberOfSpacesTotal = maxWidth - lineWordsLength + lineWords.length
        const numberOfSpaces = numberOfSpacesTotal / ((lineWords.length - 1) || 1)
        const ceilBefore = numberOfSpacesTotal % ((lineWords.length - 1) || 1)
        let line = ''
        for (i = 0; i < lineWords.length - 1; i++) {
            line += lineWords[i] + ' '.repeat(i < ceilBefore ? Math.ceil(numberOfSpaces) : Math.floor(numberOfSpaces))
        }

        line += lineWords[lineWords.length - 1]

        line += ' '.repeat(maxWidth - line.length)
        justifiedText.push(line)
    }

    return justifiedText
};
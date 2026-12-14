export function isPalindrome(x: number): boolean {
    const xStr: string = x.toString();

    const halfOfXStr: number = Math.floor(xStr.length / 2);
    for (let i = 0; i < halfOfXStr; i++) {
        if (xStr[i] !== xStr[xStr.length - 1 - i]) {
            return false
        }
    }

    return true;
};
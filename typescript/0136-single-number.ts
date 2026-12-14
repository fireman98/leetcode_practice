export function singleNumber(nums: number[]): number {
    const singleElements: Set<number> = new Set();
    for (let i = 0; i < nums.length; i++) {
        if (singleElements.has(nums[i])) {
            singleElements.delete(nums[i]);
        } else {
            singleElements.add(nums[i]);
        }
    }

    return Array.from(singleElements)[0];
};
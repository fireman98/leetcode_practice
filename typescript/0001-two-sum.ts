export function twoSum(nums: number[], target: number): number[] {
    const solutionMap: Map<number, number> = new Map();

    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (solutionMap.has(diff)) {
            return [i, solutionMap.get(diff)!];
        }

        solutionMap.set(nums[i], i);
    }

    return [];
};
class TreeNode {
    val: number
    left: TreeNode | null
    right: TreeNode | null
    constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
        this.val = (val === undefined ? 0 : val)
        this.left = (left === undefined ? null : left)
        this.right = (right === undefined ? null : right)
    }
}


export function isBalanced(root: TreeNode | null): boolean {
    if (!root)
        return true;

    if (!root.left && !root.right)
        return true;

    if (Math.abs(depthOf(root.left) - depthOf(root.right)) > 1) {
        return false;
    }

    return isBalanced(root.left) && isBalanced(root.right);
};

function depthOf(root: TreeNode | null, depth: number = 0): number {
    if (!root) {
        return depth;
    }

    return Math.max(depthOf(root.left, depth + 1), depthOf(root.right, depth + 1));
}
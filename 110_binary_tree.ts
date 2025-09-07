/*
https://leetcode.com/problems/balanced-binary-tree/description

Given a binary tree, determine if it is height-balanced.

 

Example 1:


Input: root = [3,9,20,null,null,15,7]
Output: true
Example 2:


Input: root = [1,2,2,3,3,null,null,4,4]
Output: false
Example 3:

Input: root = []
Output: true
 

Constraints:

The number of nodes in the tree is in the range [0, 5000].
-104 <= Node.val <= 104
*/

/**
 * Definition for a binary tree node.
 */ class TreeNode {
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
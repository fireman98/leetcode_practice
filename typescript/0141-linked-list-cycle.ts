class ListNode {
    val: number
    next: ListNode | null
    constructor(val?: number, next?: ListNode | null) {
        this.val = (val === undefined ? 0 : val)
        this.next = (next === undefined ? null : next)
    }
}


// This is suboptimal, but works within the constraints. Optimal solution is Floyd's Tortoise and Hare algorithm. See 142
export function hasCycle(head: ListNode | null): boolean {
    if (!head) {
        return false;
    }

    let i = 0;
    while (i < 10001 && head.next) {
        i++;
        head = head.next;
    }


    return !!head.next;
};

/*function hasCycle(head: ListNode | null): boolean {
    if (!head) {
        return false;
    }

    const nodeSet: Set<ListNode> = new Set([head]);

    while (head.next) {
        if (nodeSet.has(head.next)) {
            return true;
        }
        nodeSet.add(head.next);
        head = head.next;
    }

    return false;
};*/
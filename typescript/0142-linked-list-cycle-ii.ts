class ListNode {
    val: number
    next: ListNode | null
    constructor(val?: number, next?: ListNode | null) {
        this.val = (val === undefined ? 0 : val)
        this.next = (next === undefined ? null : next)
    }
}


export function detectCycle(head: ListNode | null): ListNode | null {
    let slow: ListNode | null | undefined = head;
    let fast: ListNode | null | undefined = head;

    while (fast) {
        slow = slow!.next;
        fast = fast.next?.next;

        if (slow === fast) {
            break;
        }
    }

    if (!fast) {
        return null;
    }

    slow = head;
    while (slow !== fast) {
        slow = slow!.next;
        fast = fast!.next;
    }

    return slow;
};
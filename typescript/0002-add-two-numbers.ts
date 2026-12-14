class ListNode {
    val: number
    next: ListNode | null
    constructor(val?: number, next?: ListNode | null) {
        this.val = (val === undefined ? 0 : val)
        this.next = (next === undefined ? null : next)
    }
}


export function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
    const firstResultNode = new ListNode(0, null);
    let currentResultNode: ListNode = firstResultNode;

    let carry = 0;
    while (l1 && l2) {
        currentResultNode.next = new ListNode(0, null);
        currentResultNode = currentResultNode.next;

        const subresult = l1.val + l2.val + carry;
        carry = subresult >= 10 ? 1 : 0;
        currentResultNode.val = subresult % 10;

        l1 = l1.next;
        l2 = l2.next;
    }

    while (l1) {
        currentResultNode.next = new ListNode(0, null);
        currentResultNode = currentResultNode.next;

        const subresult = l1.val + carry;
        carry = subresult >= 10 ? 1 : 0;
        currentResultNode.val = subresult % 10;

        l1 = l1.next;
    }

    while (l2) {
        currentResultNode.next = new ListNode(0, null);
        currentResultNode = currentResultNode.next;

        const subresult = l2.val + carry;
        carry = subresult >= 10 ? 1 : 0;
        currentResultNode.val = subresult % 10;

        l2 = l2.next;
    }

    if (carry) {
        currentResultNode.next = new ListNode(1, null);
    }

    return firstResultNode.next;
};
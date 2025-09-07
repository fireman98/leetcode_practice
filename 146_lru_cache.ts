/*
https://leetcode.com/problems/lru-cache

Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.

Implement the LRUCache class:

LRUCache(int capacity) Initialize the LRU cache with positive size capacity.
int get(int key) Return the value of the key if the key exists, otherwise return -1.
void put(int key, int value) Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key.
The functions get and put must each run in O(1) average time complexity.

 

Example 1:

Input
["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]
[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]
Output
[null, null, null, 1, null, -1, null, -1, 3, 4]

Explanation
LRUCache lRUCache = new LRUCache(2);
lRUCache.put(1, 1); // cache is {1=1}
lRUCache.put(2, 2); // cache is {1=1, 2=2}
lRUCache.get(1);    // return 1
lRUCache.put(3, 3); // LRU key was 2, evicts key 2, cache is {1=1, 3=3}
lRUCache.get(2);    // returns -1 (not found)
lRUCache.put(4, 4); // LRU key was 1, evicts key 1, cache is {4=4, 3=3}
lRUCache.get(1);    // return -1 (not found)
lRUCache.get(3);    // return 3
lRUCache.get(4);    // return 4
 

Constraints:

1 <= capacity <= 3000
0 <= key <= 104
0 <= value <= 105
At most 2 * 105 calls will be made to get and put.
*/

type CacheNode = {
    key: number;
    value: number;
    next: CacheNode | null;
    prev: CacheNode | null;
}

export class LRUCache {
    _cache: Map<number, CacheNode>;
    _mostRecentlyUsed: CacheNode | null = null;
    _leastRecentlyUsed: CacheNode | null = null;
    _capacity: number;

    constructor(capacity: number) {
        this._cache = new Map();
        this._capacity = capacity;
    }

    _moveCacheNodeToFirst(node: CacheNode) {
        if (node === this._mostRecentlyUsed) {
            return;
        }

        if (node.prev) {
            node.prev.next = node.next;
        }
        if (node.next) {
            node.next.prev = node.prev;
        }

        if (node === this._leastRecentlyUsed) {
            this._leastRecentlyUsed = node.prev;
        }

        node.prev = null;
        node.next = this._mostRecentlyUsed;

        this._mostRecentlyUsed!.prev = node;
        this._mostRecentlyUsed = node;
    }

    _discardLRU() {
        if (this._leastRecentlyUsed === null) {
            return;
        }

        this._cache.delete(this._leastRecentlyUsed.key)
        const prev = this._leastRecentlyUsed.prev
        if (prev) {
            prev.next = null;
            this._leastRecentlyUsed.prev = null;
            this._leastRecentlyUsed = prev;
        } else {
            this._mostRecentlyUsed = null;
            this._leastRecentlyUsed = null;
        }

    }

    get(key: number): number {
        const result = this._cache.get(key);

        if (!result) {
            return -1;
        }

        this._moveCacheNodeToFirst(result);
        return result.value;
    }

    put(key: number, value: number): void {
        const cacheHasElement = this._cache.has(key);
        if (!(cacheHasElement || this._cache.size < this._capacity)) {
            this._discardLRU();
        }

        if (cacheHasElement) {
            const cacheNode: CacheNode = this._cache.get(key)!;
            cacheNode.value = value;
            this._moveCacheNodeToFirst(cacheNode);
        } else {
            const cacheNode = {
                key,
                value,
                prev: null,
                next: this._mostRecentlyUsed
            }
            this._cache.set(key, cacheNode);

            if (this._mostRecentlyUsed) {
                this._mostRecentlyUsed.prev = cacheNode;
            }

            this._mostRecentlyUsed = cacheNode
            if (!this._leastRecentlyUsed) {
                this._leastRecentlyUsed = cacheNode;
            }
        }
    }
}

/**
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */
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


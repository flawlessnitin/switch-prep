import { describe, expect, it } from "bun:test";
import { MinHeap } from "./MinHeap.ts";

describe("MinHeap", () => {
  it("pops numbers in ascending order", () => {
    const heap = new MinHeap<number>();
    for (const n of [5, 1, 9, 3, 7, 1]) {
      heap.push(n);
    }

    expect(heap.size).toBe(6);
    expect(heap.peek()).toBe(1);

    const out: number[] = [];
    while (!heap.isEmpty()) {
      out.push(heap.pop()!);
    }
    expect(out).toEqual([1, 1, 3, 5, 7, 9]);
    expect(heap.pop()).toBeUndefined();
    expect(heap.peek()).toBeUndefined();
  });

  it("supports custom comparator for max-heap or objects", () => {
    const heap = new MinHeap<{ id: string; priority: number }>(
      (a, b) => b.priority - a.priority
    );
    heap.push({ id: "low", priority: 1 });
    heap.push({ id: "high", priority: 10 });
    heap.push({ id: "mid", priority: 5 });

    expect(heap.pop()?.id).toBe("high");
    expect(heap.pop()?.id).toBe("mid");
    expect(heap.pop()?.id).toBe("low");
  });
});

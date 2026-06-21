export class HeapNode {
  value: number;
  id: string;
  x: number = 0;
  y: number = 0;

  constructor(value: number, id?: string) {
    this.value = value;
    this.id = id || Math.random().toString(36).substr(2, 9);
  }
}

export class Heap {
  array: HeapNode[] = [];
  isMinHeap: boolean;

  constructor(isMinHeap: boolean = true) {
    this.isMinHeap = isMinHeap;
  }

  clone(): Heap {
    const newHeap = new Heap(this.isMinHeap);
    newHeap.array = this.array.map(node => {
      const n = new HeapNode(node.value, node.id);
      n.x = node.x;
      n.y = node.y;
      return n;
    });
    return newHeap;
  }

  // Purely data operations (the generator will do the step-by-step logic)
  // We only provide a method to calculate layout for the visualizer
  calculateLayout(width: number, startY: number = 40, levelHeight: number = 80) {
    if (this.array.length === 0) return;

    for (let i = 0; i < this.array.length; i++) {
      const d = Math.floor(Math.log2(i + 1));
      const p = i - (Math.pow(2, d) - 1);
      const w = Math.pow(2, d);
      
      const segmentWidth = width / w;
      const x = (p + 0.5) * segmentWidth;
      const y = startY + d * levelHeight;

      this.array[i].x = x;
      this.array[i].y = y;
    }
  }

  getNodes(): HeapNode[] {
    return this.array;
  }

  getEdges(): { source: HeapNode, target: HeapNode }[] {
    const edges: { source: HeapNode, target: HeapNode }[] = [];
    for (let i = 0; i < this.array.length; i++) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      
      if (left < this.array.length) {
        edges.push({ source: this.array[i], target: this.array[left] });
      }
      if (right < this.array.length) {
        edges.push({ source: this.array[i], target: this.array[right] });
      }
    }
    return edges;
  }
}

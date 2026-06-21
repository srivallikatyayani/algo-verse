import type { AlgorithmGenerator } from '../engine/types';
import { Heap, HeapNode } from '../data-structures/Heap';

function compare(a: number, b: number, isMinHeap: boolean): boolean {
  return isMinHeap ? a < b : a > b;
}

export function* insertGenerator(heap: Heap, value: number): AlgorithmGenerator {
  const newNode = new HeapNode(value);
  
  yield { id: 'i1', action: 'Step 1: Add new element', description: `Inserting ${value} at the end of the heap.`, activeNodes: [], visitedNodes: [], metadata: { action: 'INSERT' } };
  
  heap.array.push(newNode);
  let current = heap.array.length - 1;
  
  yield { id: 'i2', action: 'Step 2: SET CURRENT = Size - 1', description: `New element placed at index ${current}.`, activeNodes: [newNode.id], visitedNodes: [], metadata: { action: 'INSERT', treeUpdated: true } };

  while (current > 0) {
    const parent = Math.floor((current - 1) / 2);
    const parentNode = heap.array[parent];
    
    yield { id: `i4-compare-${current}`, action: 'Step 4: Compare with PARENT', description: `Comparing ${newNode.value} (CURRENT) with ${parentNode.value} (PARENT).`, activeNodes: [newNode.id, parentNode.id], visitedNodes: [], metadata: { action: 'INSERT' } };
    
    if (compare(newNode.value, parentNode.value, heap.isMinHeap)) {
      yield { id: `i4-swap-${current}`, action: 'Swap(CURRENT, PARENT)', description: `Heap property violated. Swapping ${newNode.value} and ${parentNode.value}.`, activeNodes: [newNode.id, parentNode.id], visitedNodes: [], metadata: { action: 'INSERT' } };
      
      // Swap in array
      heap.array[current] = parentNode;
      heap.array[parent] = newNode;
      
      // We don't swap IDs or X/Y here; we literally swap the node objects in the array.
      // Next layout recalculation will update their geometric X/Y properly.
      
      yield { id: `i4-swapped-${current}`, action: 'Update indices', description: `Swap complete. Bubble up continues.`, activeNodes: [newNode.id], visitedNodes: [], metadata: { action: 'INSERT', treeUpdated: true } };
      
      current = parent;
    } else {
      yield { id: `i4-break-${current}`, action: 'Heap Property Valid', description: `Heap property is satisfied. Stopping bubble up.`, activeNodes: [newNode.id], visitedNodes: [], metadata: { action: 'INSERT' } };
      break;
    }
  }

  yield { id: 'i5', action: 'Step 5: EXIT', description: `Insertion of ${value} complete!`, activeNodes: [], visitedNodes: [], metadata: { action: 'INSERT' } };
}

export function* extractGenerator(heap: Heap): AlgorithmGenerator {
  yield { id: 'e1', action: 'Step 1: Check if Empty', description: `Preparing to extract the root element.`, activeNodes: [], visitedNodes: [], metadata: { action: 'EXTRACT' } };

  if (heap.array.length === 0) {
    yield { id: 'e1-empty', action: 'RETURN (Empty)', description: `Heap is empty! Nothing to extract.`, activeNodes: [], visitedNodes: [], metadata: { action: 'EXTRACT', not_found: true } };
    return;
  }

  const extractedNode = heap.array[0];
  const extractVal = extractedNode.value;

  yield { id: 'e2', action: 'Step 2: EXTRACT = Array[0]', description: `Identified root value: ${extractVal}.`, activeNodes: [extractedNode.id], visitedNodes: [], metadata: { action: 'EXTRACT', resultStr: extractVal.toString() } };

  if (heap.array.length === 1) {
    heap.array.pop();
    yield { id: 'e3-last', action: 'Remove root', description: `Heap is now empty.`, activeNodes: [], visitedNodes: [], metadata: { action: 'EXTRACT', treeUpdated: true, resultStr: extractVal.toString() } };
    return;
  }

  const lastNode = heap.array.pop()!;
  heap.array[0] = lastNode;

  yield { id: 'e3', action: 'Step 3 & 4: Replace Root', description: `Replaced root with the last element (${lastNode.value}). Size decreased.`, activeNodes: [lastNode.id], visitedNodes: [], metadata: { action: 'EXTRACT', treeUpdated: true, resultStr: extractVal.toString() } };

  let current = 0;
  
  while (true) {
    const left = 2 * current + 1;
    const right = 2 * current + 2;
    let extreme = current;

    yield { id: `e6-check-${current}`, action: 'Step 6: Repeat while CURRENT has children', description: `Checking children of ${lastNode.value}.`, activeNodes: [lastNode.id], visitedNodes: [], metadata: { action: 'EXTRACT', resultStr: extractVal.toString() } };

    if (left < heap.array.length) {
      if (compare(heap.array[left].value, heap.array[extreme].value, heap.isMinHeap)) {
        extreme = left;
      }
    }

    if (right < heap.array.length) {
      if (compare(heap.array[right].value, heap.array[extreme].value, heap.isMinHeap)) {
        extreme = right;
      }
    }

    if (extreme !== current) {
      const extremeNode = heap.array[extreme];
      yield { id: `e6-swap-${current}`, action: 'Swap(CURRENT, ExtremeChild)', description: `Heap property violated. Swapping ${lastNode.value} with extreme child ${extremeNode.value}.`, activeNodes: [lastNode.id, extremeNode.id], visitedNodes: [], metadata: { action: 'EXTRACT', resultStr: extractVal.toString() } };
      
      heap.array[extreme] = lastNode;
      heap.array[current] = extremeNode;

      yield { id: `e6-swapped-${current}`, action: 'CURRENT = ExtremeChild', description: `Swap complete. Bubble down continues.`, activeNodes: [lastNode.id], visitedNodes: [], metadata: { action: 'EXTRACT', treeUpdated: true, resultStr: extractVal.toString() } };
      
      current = extreme;
    } else {
      yield { id: `e6-break-${current}`, action: 'Heap Property Valid', description: `Heap property satisfied. Stopping bubble down.`, activeNodes: [lastNode.id], visitedNodes: [], metadata: { action: 'EXTRACT', resultStr: extractVal.toString() } };
      break;
    }
  }

  yield { id: 'e7', action: 'Step 7: RETURN EXTRACT', description: `Extracted value: ${extractVal}`, activeNodes: [], visitedNodes: [], metadata: { action: 'EXTRACT', resultStr: extractVal.toString() } };
}

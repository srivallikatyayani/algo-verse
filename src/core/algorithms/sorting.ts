import type { AlgorithmGenerator } from '../engine/types';

export function* bubbleSortGenerator(A: number[]): AlgorithmGenerator {
  const arr = [...A];
  const N = arr.length;

  yield {
    id: `bs-start`,
    action: `Step 1: Start Bubble Sort`,
    description: `We will repeatedly step through the list, compare adjacent elements, and swap them if they are in the wrong order.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { N }
  };

  for (let i = 1; i < N; i++) {
    for (let j = 0; j < N - i; j++) {
      yield {
        id: `bs-compare-${i}-${j}`,
        action: `Step 3: Compare A[J] and A[J+1]`,
        description: `Comparing elements at index ${j} and ${j + 1}.`,
        activeNodes: [j, j + 1],
        visitedNodes: Array.from({length: i - 1}, (_, k) => N - 1 - k),
        metadata: { I: i, J: j, N, 'A[J]': arr[j], 'A[J+1]': arr[j+1] }
      };

      if (arr[j] > arr[j + 1]) {
        yield {
          id: `bs-swap-${i}-${j}`,
          action: `Step 3: Swap A[J] and A[J+1]`,
          description: `${arr[j]} > ${arr[j + 1]}, so we swap them.`,
          activeNodes: [j, j + 1],
          visitedNodes: Array.from({length: i - 1}, (_, k) => N - 1 - k),
          metadata: { I: i, J: j, N, TEMP: arr[j], swap: true }
        };
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        
        yield {
          id: `bs-swapped-${i}-${j}`,
          action: `Step 3: Elements Swapped`,
          description: `Array updated after swap.`,
          activeNodes: [j, j + 1],
          visitedNodes: Array.from({length: i - 1}, (_, k) => N - 1 - k),
          metadata: { I: i, J: j, N, arrayState: [...arr] }
        };
      }
    }
  }

  yield {
    id: `bs-end`,
    action: `Step 4: EXIT`,
    description: `The array is now fully sorted.`,
    activeNodes: [],
    visitedNodes: Array.from({length: N}, (_, k) => k),
    metadata: { arrayState: [...arr] }
  };
}

export function* selectionSortGenerator(A: number[]): AlgorithmGenerator {
  const arr = [...A];
  const N = arr.length;

  for (let i = 0; i < N - 1; i++) {
    let minIdx = i;
    
    yield {
      id: `ss-outer-${i}`,
      action: `Step 2: SET MIN = I`,
      description: `Assuming element at index ${i} is the minimum.`,
      activeNodes: [minIdx],
      visitedNodes: Array.from({length: i}, (_, k) => k),
      metadata: { I: i, MIN: minIdx, N }
    };

    for (let j = i + 1; j < N; j++) {
      yield {
        id: `ss-compare-${i}-${j}`,
        action: `Step 2: IF A[J] < A[MIN]`,
        description: `Comparing current element with current minimum.`,
        activeNodes: [j, minIdx],
        visitedNodes: Array.from({length: i}, (_, k) => k),
        metadata: { I: i, J: j, MIN: minIdx, 'A[J]': arr[j], 'A[MIN]': arr[minIdx] }
      };

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        yield {
          id: `ss-newmin-${i}-${j}`,
          action: `Step 2: SET MIN = J`,
          description: `Found a new minimum element at index ${j}.`,
          activeNodes: [minIdx],
          visitedNodes: Array.from({length: i}, (_, k) => k),
          metadata: { I: i, J: j, MIN: minIdx }
        };
      }
    }

    if (minIdx !== i) {
      yield {
        id: `ss-swap-${i}`,
        action: `Step 3: Swap A[I] and A[MIN]`,
        description: `Swapping minimum element ${arr[minIdx]} with element at index ${i}.`,
        activeNodes: [i, minIdx],
        visitedNodes: Array.from({length: i}, (_, k) => k),
        metadata: { I: i, MIN: minIdx, TEMP: arr[i], swap: true }
      };
      const temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;
      
      yield {
        id: `ss-swapped-${i}`,
        action: `Step 3: Elements Swapped`,
        description: `Array updated after swap.`,
        activeNodes: [i, minIdx],
        visitedNodes: Array.from({length: i + 1}, (_, k) => k),
        metadata: { I: i, MIN: minIdx, arrayState: [...arr] }
      };
    } else {
        yield {
            id: `ss-noswap-${i}`,
            action: `Step 3: MIN == I`,
            description: `Element is already in the correct place.`,
            activeNodes: [i],
            visitedNodes: Array.from({length: i + 1}, (_, k) => k),
            metadata: { I: i, MIN: minIdx }
        };
    }
  }

  yield {
    id: `ss-end`,
    action: `Step 4: EXIT`,
    description: `The array is now fully sorted.`,
    activeNodes: [],
    visitedNodes: Array.from({length: N}, (_, k) => k),
    metadata: { arrayState: [...arr] }
  };
}

export function* insertionSortGenerator(A: number[]): AlgorithmGenerator {
  const arr = [...A];
  const N = arr.length;

  for (let i = 1; i < N; i++) {
    const temp = arr[i];
    let j = i - 1;

    yield {
      id: `is-outer-${i}`,
      action: `Step 2 & 3: SET TEMP = A[I], J = I - 1`,
      description: `Picking element at index ${i} to insert into the sorted portion.`,
      activeNodes: [i],
      visitedNodes: Array.from({length: i}, (_, k) => k),
      metadata: { I: i, J: j, TEMP: temp, N }
    };

    while (j >= 0 && temp < arr[j]) {
      yield {
        id: `is-compare-${i}-${j}`,
        action: `Step 4: Repeat while TEMP < A[J]`,
        description: `${temp} < ${arr[j]}, so we must shift A[J] to the right.`,
        activeNodes: [j, j + 1],
        visitedNodes: Array.from({length: i}, (_, k) => k),
        metadata: { I: i, J: j, TEMP: temp, 'A[J]': arr[j] }
      };

      arr[j + 1] = arr[j];
      
      yield {
        id: `is-shift-${i}-${j}`,
        action: `Step 4: SET A[J+1] = A[J]`,
        description: `Shifted element to the right.`,
        activeNodes: [j + 1],
        visitedNodes: Array.from({length: i}, (_, k) => k),
        metadata: { I: i, J: j, TEMP: temp, arrayState: [...arr] }
      };
      
      j--;
    }

    arr[j + 1] = temp;
    
    yield {
      id: `is-insert-${i}`,
      action: `Step 5: SET A[J+1] = TEMP`,
      description: `Inserted ${temp} at index ${j + 1}.`,
      activeNodes: [j + 1],
      visitedNodes: Array.from({length: i + 1}, (_, k) => k),
      metadata: { I: i, J: j, TEMP: temp, arrayState: [...arr] }
    };
  }

  yield {
    id: `is-end`,
    action: `Step 6: EXIT`,
    description: `The array is now fully sorted.`,
    activeNodes: [],
    visitedNodes: Array.from({length: N}, (_, k) => k),
    metadata: { arrayState: [...arr] }
  };
}

export function* mergeSortGenerator(A: number[]): AlgorithmGenerator {
  const arr = [...A];
  const N = arr.length;
  
  yield {
    id: `ms-start`,
    action: `Start Merge Sort`,
    description: `Divide and conquer: recursively split the array in half until sizes are 1, then merge them in sorted order.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { N, arrayState: [...arr] }
  };

  function* merge(beg: number, mid: number, end: number): Generator<any, void, unknown> {
    let n1 = mid - beg + 1;
    let n2 = end - mid;
    let L = new Array(n1);
    let R = new Array(n2);

    for (let i = 0; i < n1; i++) L[i] = arr[beg + i];
    for (let j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

    let i = 0, j = 0, k = beg;

    yield {
      id: `ms-merge-start-${beg}-${end}`,
      action: `Step 5: CALL MERGE (A, ${beg}, ${mid}, ${end})`,
      description: `Merging two sorted sub-arrays: [${beg}..${mid}] and [${mid+1}..${end}].`,
      activeNodes: Array.from({length: end - beg + 1}, (_, idx) => beg + idx),
      visitedNodes: [],
      metadata: { BEG: beg, MID: mid, END: end, arrayState: [...arr] }
    };

    while (i < n1 && j < n2) {
      if (L[i] <= R[j]) {
        arr[k] = L[i];
        i++;
      } else {
        arr[k] = R[j];
        j++;
      }
      yield {
        id: `ms-merge-step-${k}`,
        action: `Merging elements`,
        description: `Placed ${arr[k]} at index ${k}.`,
        activeNodes: [k],
        visitedNodes: [],
        metadata: { BEG: beg, MID: mid, END: end, K: k, arrayState: [...arr] }
      };
      k++;
    }

    while (i < n1) {
      arr[k] = L[i];
      i++;
      k++;
    }

    while (j < n2) {
      arr[k] = R[j];
      j++;
      k++;
    }
    
    yield {
      id: `ms-merge-done-${beg}-${end}`,
      action: `Merge Complete`,
      description: `Sub-array [${beg}..${end}] is now sorted.`,
      activeNodes: [],
      visitedNodes: Array.from({length: end - beg + 1}, (_, idx) => beg + idx),
      metadata: { BEG: beg, END: end, arrayState: [...arr] }
    };
  }

  function* mergeSort(beg: number, end: number): Generator<any, void, unknown> {
    if (beg < end) {
      let mid = Math.floor((beg + end) / 2);
      
      yield {
        id: `ms-divide-${beg}-${end}`,
        action: `Step 2: SET MID = (BEG + END) / 2`,
        description: `Splitting array [${beg}..${end}] at MID=${mid}.`,
        activeNodes: [mid],
        visitedNodes: [],
        metadata: { BEG: beg, MID: mid, END: end }
      };

      yield* mergeSort(beg, mid);
      yield* mergeSort(mid + 1, end);
      yield* merge(beg, mid, end);
    }
  }

  yield* mergeSort(0, N - 1);

  yield {
    id: `ms-end`,
    action: `Step 6: EXIT`,
    description: `The array is now fully sorted.`,
    activeNodes: [],
    visitedNodes: Array.from({length: N}, (_, k) => k),
    metadata: { arrayState: [...arr] }
  };
}

export function* quickSortGenerator(A: number[]): AlgorithmGenerator {
  const arr = [...A];
  const N = arr.length;

  yield {
    id: `qs-start`,
    action: `Start Quick Sort`,
    description: `Divide and conquer: pick a pivot, partition the array, and recursively sort both halves.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { N, arrayState: [...arr] }
  };

  function* partition(beg: number, end: number): Generator<any, number, unknown> {
    let pivot = arr[end];
    let i = beg - 1;
    
    yield {
      id: `qs-part-start-${beg}-${end}`,
      action: `Step 2: CALL PARTITION (A, ${beg}, ${end}, LOC)`,
      description: `Partitioning subarray [${beg}..${end}] with pivot ${pivot} at index ${end}.`,
      activeNodes: [end],
      visitedNodes: [],
      metadata: { BEG: beg, END: end, PIVOT: pivot }
    };

    for (let j = beg; j < end; j++) {
      yield {
        id: `qs-compare-${j}`,
        action: `Compare with pivot`,
        description: `Comparing ${arr[j]} with pivot ${pivot}.`,
        activeNodes: [j, end],
        visitedNodes: [],
        metadata: { I: i, J: j, PIVOT: pivot }
      };

      if (arr[j] < pivot) {
        i++;
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        
        yield {
          id: `qs-swap-${i}-${j}`,
          action: `Swap elements`,
          description: `Swapped ${arr[i]} and ${arr[j]} because ${arr[i]} < pivot.`,
          activeNodes: [i, j],
          visitedNodes: [],
          metadata: { I: i, J: j, arrayState: [...arr] }
        };
      }
    }

    let temp = arr[i + 1];
    arr[i + 1] = arr[end];
    arr[end] = temp;
    
    yield {
      id: `qs-pivot-place-${i+1}`,
      action: `Place Pivot`,
      description: `Placed pivot ${pivot} at its correct sorted position ${i + 1}.`,
      activeNodes: [i + 1],
      visitedNodes: [i + 1],
      metadata: { LOC: i + 1, arrayState: [...arr] }
    };

    return i + 1;
  }

  function* quickSort(beg: number, end: number): Generator<any, void, unknown> {
    if (beg < end) {
      let loc = yield* partition(beg, end);
      
      yield {
        id: `qs-divide-${beg}-${end}`,
        action: `Step 3 & 4: Recursive Calls`,
        description: `Recursively sorting left [${beg}..${loc - 1}] and right [${loc + 1}..${end}].`,
        activeNodes: [],
        visitedNodes: [loc],
        metadata: { BEG: beg, LOC: loc, END: end }
      };

      yield* quickSort(beg, loc - 1);
      yield* quickSort(loc + 1, end);
    }
  }

  yield* quickSort(0, N - 1);

  yield {
    id: `qs-end`,
    action: `Step 5: EXIT`,
    description: `The array is now fully sorted.`,
    activeNodes: [],
    visitedNodes: Array.from({length: N}, (_, k) => k),
    metadata: { arrayState: [...arr] }
  };
}

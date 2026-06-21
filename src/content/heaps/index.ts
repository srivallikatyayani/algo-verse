import type { ModuleContent } from '../../types/content';

export const heapContent: ModuleContent = {
  id: 'heaps',
  title: 'Binary Heaps',
  chapterReference: 'Chapter 11: Heaps',
  theory: {
    definition: "A Binary Heap is a special type of complete binary tree. It allows fast access to the minimum or maximum element. A complete binary tree is one where all levels are filled except possibly the last, which is filled from left to right.",
    representation: "A heap is typically represented as an array. For any element at index i, its left child is at index 2i + 1, its right child is at index 2i + 2, and its parent is at index Math.floor((i - 1) / 2). This array representation is extremely space-efficient.",
    operations: [
      {
        name: "Min Heap",
        description: "The value of the root node is the smallest, and this property is true for all subtrees. Every parent node is less than or equal to its children."
      },
      {
        name: "Max Heap",
        description: "The value of the root node is the largest, and this rule also applies to all subtrees. Every parent node is greater than or equal to its children."
      },
      {
        name: "Insertion",
        description: "Add the new element at the end of the heap (next available position). Perform heapify-up (bubble up) to restore the heap property."
      },
      {
        name: "Deletion (Extract)",
        description: "Replace the root with the last element in the heap, remove the last element, and perform heapify-down (bubble down) to restore the heap property."
      }
    ]
  },
  complexity: {
    time: {
      best: "O(1) for peek, O(log n) for insert/delete",
      average: "O(log n) for insert/delete, O(1) for peek",
      worst: "O(log n) for insert/delete, O(1) for peek"
    },
    space: "O(n) - array allocation"
  },
  algorithms: {
    insert: {
      name: "Insertion",
      pseudocode: [
        "Step 1: Add new element to the end of the array",
        "Step 2: SET CURRENT = Size - 1",
        "Step 3: SET PARENT = (CURRENT - 1) / 2",
        "Step 4: Repeat while CURRENT > 0 and HeapProperty is violated:",
        "           Swap(Array[CURRENT], Array[PARENT])",
        "           CURRENT = PARENT",
        "           PARENT = (CURRENT - 1) / 2",
        "[END OF LOOP]",
        "Step 5: EXIT"
      ]
    },
    extract: {
      name: "Deletion (Extract)",
      pseudocode: [
        "Step 1: IF Size == 0, RETURN (Heap is Empty)",
        "Step 2: EXTRACT = Array[0]",
        "Step 3: Array[0] = Array[Size - 1]",
        "Step 4: Size = Size - 1",
        "Step 5: SET CURRENT = 0",
        "Step 6: Repeat while CURRENT has children:",
        "           Find ExtremeChild (min or max) of CURRENT",
        "           IF Array[CURRENT] violates property with ExtremeChild:",
        "               Swap(Array[CURRENT], Array[ExtremeChild])",
        "               CURRENT = ExtremeChild",
        "           ELSE:",
        "               BREAK",
        "[END OF LOOP]",
        "Step 7: RETURN EXTRACT"
      ]
    }
  },
  applications: [
    "Priority Queues (Job scheduling, Bandwidth management)",
    "Heap Sort Algorithm",
    "Dijkstra's Shortest Path Algorithm (using Min-Heap)",
    "Finding the K-th largest/smallest element"
  ],
  challengeQuestions: [
    {
      title: "Kth Largest Element",
      description: "Find the kth largest element in an unsorted array using a Min-Heap.",
      difficulty: "Medium"
    },
    {
      title: "Merge K Sorted Lists",
      description: "Merge k sorted linked lists and return it as one sorted list.",
      difficulty: "Hard"
    }
  ],
  interviewQuestions: [
    {
      question: "Why are Heaps represented as arrays instead of nodes and pointers?",
      answer: "Because a binary heap is always a complete binary tree, representing it as an array is extremely space-efficient. There is no need to store left and right pointers, and parent/child relationships can be calculated instantly using simple math (2i+1, 2i+2)."
    },
    {
      question: "What is the time complexity of building a heap from an unsorted array?",
      answer: "Although inserting n elements one by one takes O(n log n) time, the 'Heapify' algorithm builds a heap in O(n) time by starting from the last non-leaf node and bubbling down."
    }
  ]
};

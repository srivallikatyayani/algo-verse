import type { ModuleContent } from '../../types/content';

export const arraysContent: ModuleContent = {
  id: 'arrays',
  title: 'Arrays, Searching & Sorting',
  chapterReference: 'Chapters 3 & 14: Arrays and Sorting',
  theory: {
    definition: 'An array is a collection of similar data elements stored in consecutive memory locations. Sorting is the process of arranging these elements in a specific order (ascending or descending) to optimize searching and data retrieval.',
    representation: 'A linear array LA is represented by contiguous memory. Elements are accessed via their index. Sorting algorithms manipulate these elements in-place or using auxiliary arrays.',
    operations: [
      { name: 'Searching', description: 'Finding the location of an element. E.g., Linear Search.' },
      { name: 'Bubble Sort', description: 'Repeatedly stepping through the list, comparing adjacent elements and swapping them if they are in the wrong order.' },
      { name: 'Selection Sort', description: 'Finding the minimum element from the unsorted part and putting it at the beginning.' },
      { name: 'Insertion Sort', description: 'Building the final sorted array one item at a time by inserting elements into their correct position.' },
      { name: 'Merge Sort', description: 'A divide-and-conquer algorithm that divides the array into halves, sorts them, and merges them back.' },
      { name: 'Quick Sort', description: 'A divide-and-conquer algorithm that picks a pivot and partitions the array around the pivot.' }
    ]
  },
  complexity: {
    time: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
    space: 'O(n)'
  },
  applications: [
    'Sorting is fundamental to databases for fast query execution.',
    'Used as a prerequisite for Binary Search.',
    'Merge Sort is used in external sorting when data cannot fit in memory.',
    'Quick Sort is highly efficient for in-memory sorting.'
  ],
  algorithms: {
    linearSearch: {
      name: 'Linear Search',
      pseudocode: [
        'Step 1: [Initialize] SET POS = -1, I = 0',
        'Step 2: Repeat Step 3 while I <= UB',
        'Step 3: IF LA[I] == VAL',
        '            SET POS = I',
        '            PRINT POS',
        '            Go to Step 5',
        '        [END OF IF]',
        '        SET I = I + 1',
        '[END OF LOOP]',
        'Step 4: IF POS == -1',
        '            PRINT "VALUE IS NOT PRESENT IN THE ARRAY"',
        '[END OF IF]',
        'Step 5: EXIT'
      ],
      complexity: { time: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' }, space: 'O(1)' }
    },
    bubbleSort: {
      name: 'Bubble Sort',
      pseudocode: [
        'Step 1: Repeat Steps 2 and 3 for I = 1 to N-1',
        'Step 2: SET J = 0',
        'Step 3: Repeat while J < N - I',
        '            IF A[J] > A[J+1]',
        '                TEMP = A[J]',
        '                A[J] = A[J+1]',
        '                A[J+1] = TEMP',
        '            [END OF IF]',
        '            SET J = J + 1',
        '        [END OF INNER LOOP]',
        '[END OF OUTER LOOP]',
        'Step 4: EXIT'
      ],
      complexity: { time: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' }, space: 'O(1)' }
    },
    selectionSort: {
      name: 'Selection Sort',
      pseudocode: [
        'Step 1: Repeat Steps 2 and 3 for I = 0 to N-2',
        'Step 2: SET MIN = I',
        '        Repeat for J = I+1 to N-1',
        '            IF A[J] < A[MIN]',
        '                SET MIN = J',
        '            [END OF IF]',
        '        [END OF INNER LOOP]',
        'Step 3: IF MIN != I',
        '            TEMP = A[I]',
        '            A[I] = A[MIN]',
        '            A[MIN] = TEMP',
        '        [END OF IF]',
        '[END OF OUTER LOOP]',
        'Step 4: EXIT'
      ],
      complexity: { time: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' }, space: 'O(1)' }
    },
    insertionSort: {
      name: 'Insertion Sort',
      pseudocode: [
        'Step 1: Repeat Steps 2 to 5 for I = 1 to N-1',
        'Step 2: SET TEMP = A[I]',
        'Step 3: SET J = I - 1',
        'Step 4: Repeat while TEMP < A[J] AND J >= 0',
        '            SET A[J+1] = A[J]',
        '            SET J = J - 1',
        '        [END OF INNER LOOP]',
        'Step 5: SET A[J+1] = TEMP',
        '[END OF OUTER LOOP]',
        'Step 6: EXIT'
      ],
      complexity: { time: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' }, space: 'O(1)' }
    },
    mergeSort: {
      name: 'Merge Sort',
      pseudocode: [
        'Step 1: IF BEG < END',
        'Step 2:     SET MID = (BEG + END) / 2',
        'Step 3:     CALL MERGE_SORT (A, BEG, MID)',
        'Step 4:     CALL MERGE_SORT (A, MID + 1, END)',
        'Step 5:     CALL MERGE (A, BEG, MID, END)',
        '        [END OF IF]',
        'Step 6: EXIT'
      ],
      complexity: { time: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, space: 'O(n)' }
    },
    quickSort: {
      name: 'Quick Sort',
      pseudocode: [
        'Step 1: IF BEG < END',
        'Step 2:     CALL PARTITION (A, BEG, END, LOC)',
        'Step 3:     CALL QUICK_SORT (A, BEG, LOC - 1)',
        'Step 4:     CALL QUICK_SORT (A, LOC + 1, END)',
        '        [END OF IF]',
        'Step 5: EXIT'
      ],
      complexity: { time: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' }, space: 'O(log n)' }
    }
  },
  interviewQuestions: [
    { question: 'Which sorting algorithm is best if the array is already mostly sorted?', answer: 'Insertion Sort is highly efficient for mostly sorted arrays, running in nearly O(n) time.' },
    { question: 'Why is Quick Sort preferred over Merge Sort for arrays?', answer: 'Quick Sort requires no extra space (in-place) and its cache locality makes it faster in practice for arrays, whereas Merge Sort requires O(n) extra space.' },
    { question: 'What does it mean for a sorting algorithm to be stable?', answer: 'A stable sorting algorithm preserves the relative order of elements with equal keys. Merge Sort and Insertion Sort are stable; Quick Sort and Selection Sort are generally not.' }
  ],
  challengeQuestions: [
    { title: 'Sort Colors (Dutch National Flag)', description: 'Given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent.', difficulty: 'Medium' },
    { title: 'Merge Intervals', description: 'Given an array of intervals, merge all overlapping intervals.', difficulty: 'Medium' }
  ]
};

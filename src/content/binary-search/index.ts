import type { ModuleContent } from '../../types/content';

export const binarySearchContent: ModuleContent = {
  id: 'binary-search',
  title: 'Binary Search',
  chapterReference: 'Chapter 14: Searching and Sorting',
  theory: {
    definition: 'Binary search is a searching algorithm that works efficiently on a sorted list. It follows a divide-and-conquer approach. At each step, it compares the target value with the middle element of the array, eliminating half of the search space based on the comparison.',
    representation: 'The search space is defined by two pointers, BEG (beginning) and END (end). The middle element is calculated as MID = (BEG + END) / 2.',
    operations: [
      { name: 'Search', description: 'Finding the location of an element with a given value in a sorted array.' }
    ]
  },
  complexity: {
    time: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)'
    },
    space: 'O(1)'
  },
  applications: [
    'Dictionary problems where elements are indexed by a key value.',
    'Finding an element in a sorted database.',
    'Used as a subroutine in more complex algorithms like finding the longest increasing subsequence.'
  ],
  algorithms: {
    binarySearch: {
      name: 'Binary Search',
      pseudocode: [
        'Step 1: [Initialize] SET BEG = lower_bound, END = upper_bound, POS = -1',
        'Step 2: Repeat Steps 3 and 4 while BEG <= END',
        'Step 3: SET MID = (BEG + END)/2',
        'Step 4: IF LA[MID] == VAL',
        '            SET POS = MID',
        '            PRINT POS',
        '            Go to Step 6',
        '        ELSE IF VAL < LA[MID]',
        '            SET END = MID - 1',
        '        ELSE',
        '            SET BEG = MID + 1',
        '        [END OF IF]',
        '[END OF LOOP]',
        'Step 5: IF POS == -1',
        '            PRINT "VALUE IS NOT PRESENT IN THE ARRAY"',
        '[END OF IF]',
        'Step 6: EXIT'
      ]
    }
  },
  interviewQuestions: [
    { question: 'What is the prerequisite for Binary Search?', answer: 'The array must be sorted in ascending or descending order before applying binary search.' },
    { question: 'Can Binary Search be implemented recursively?', answer: 'Yes. Binary Search has a naturally recursive definition. However, iterative implementations are often preferred in C to avoid function call overhead.' },
    { question: 'Why is Binary Search preferred over Linear Search?', answer: 'Binary search runs in O(log n) time, which is exponentially faster than linear search O(n) for large arrays.' }
  ],
  challengeQuestions: [
    { title: 'Find First and Last Position', description: 'Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value.', difficulty: 'Medium' },
    { title: 'Search Insert Position', description: 'Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.', difficulty: 'Easy' }
  ]
};

import type { ModuleContent } from '../../types/content';

export const queueContent: ModuleContent = {
  id: 'queues',
  title: 'Queues',
  chapterReference: 'Chapter 8: Queues',
  theory: {
    definition: 'A queue is a First-In-First-Out (FIFO) data structure in which the element that is inserted first is the first one to be taken out. The elements in a queue are added at one end called the REAR and removed from the other end called the FRONT.',
    representation: 'Queues can be represented using an array or a linked list. In the array representation, we use a 1D array QUEUE with a maximum size MAX. Two variables FRONT and REAR are maintained. FRONT stores the index of the first element, and REAR stores the index of the last element.',
    operations: [
      { name: 'enqueue()', description: 'Inserts an element into the queue at the REAR end.' },
      { name: 'dequeue()', description: 'Removes an element from the queue from the FRONT end.' },
      { name: 'getFront()', description: 'Acquires the data element available at the FRONT without deleting it.' },
      { name: 'getRear()', description: 'Acquires the data element at the REAR without deleting it.' },
      { name: 'isEmpty()', description: 'Checks if the queue is empty.' },
      { name: 'size()', description: 'Returns the total number of elements present in the queue.' }
    ]
  },
  complexity: {
    time: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
    space: 'O(n)'
  },
  applications: [
    'Serving requests on a single shared resource, like a printer, CPU task scheduling, etc.',
    'In real life scenario, Call Center phone systems uses Queues to hold people calling them in an order.',
    'Handling of interrupts in real-time systems.'
  ],
  algorithms: {
    enqueue: {
      name: 'Algorithm to insert an element in a Queue',
      pseudocode: [
        'Step 1: IF REAR == MAX - 1',
        '            Write OVERFLOW',
        '            Go to Step 4',
        '        [END OF IF]',
        'Step 2: IF FRONT == -1 and REAR == -1',
        '            SET FRONT = 0',
        '            SET REAR = 0',
        '        ELSE',
        '            SET REAR = REAR + 1',
        '        [END OF IF]',
        'Step 3: SET QUEUE[REAR] = VAL',
        'Step 4: EXIT'
      ]
    },
    dequeue: {
      name: 'Algorithm to delete an element from a Queue',
      pseudocode: [
        'Step 1: IF FRONT == -1 OR FRONT > REAR',
        '            Write UNDERFLOW',
        '            Go to Step 4',
        '        [END OF IF]',
        'Step 2: SET VAL = QUEUE[FRONT]',
        'Step 3: SET FRONT = FRONT + 1',
        'Step 4: EXIT'
      ]
    },
    getFront: {
      name: 'Algorithm for getFront operation',
      pseudocode: [
        'Step 1: IF FRONT == -1 OR FRONT > REAR',
        '            Write "QUEUE IS EMPTY"',
        '            Go to Step 4',
        '        [END OF IF]',
        'Step 2: SET VAL = QUEUE[FRONT]',
        'Step 3: RETURN VAL',
        'Step 4: EXIT'
      ]
    },
    getRear: {
      name: 'Algorithm for getRear operation',
      pseudocode: [
        'Step 1: IF FRONT == -1 OR FRONT > REAR',
        '            Write "QUEUE IS EMPTY"',
        '            Go to Step 4',
        '        [END OF IF]',
        'Step 2: SET VAL = QUEUE[REAR]',
        'Step 3: RETURN VAL',
        'Step 4: EXIT'
      ]
    },
    isEmpty: {
      name: 'Algorithm for isEmpty operation',
      pseudocode: [
        'Step 1: IF FRONT == -1 OR FRONT > REAR',
        '            RETURN TRUE',
        '        ELSE',
        '            RETURN FALSE',
        '        [END OF IF]'
      ]
    },
    size: {
      name: 'Algorithm for size operation',
      pseudocode: [
        'Step 1: IF FRONT == -1 OR FRONT > REAR',
        '            RETURN 0',
        '        ELSE',
        '            RETURN (REAR - FRONT) + 1',
        '        [END OF IF]'
      ]
    }
  },
  interviewQuestions: [
    { question: 'What is the difference between a Stack and a Queue?', answer: 'A Stack follows the Last-In-First-Out (LIFO) principle, where the last element added is the first one removed. A Queue follows the First-In-First-Out (FIFO) principle, where the first element added is the first one removed.' },
    { question: 'What is a Circular Queue?', answer: 'In a standard linear Queue, if REAR reaches the maximum size, we cannot add more elements even if there is empty space at the FRONT (due to dequeued elements). A Circular Queue connects the last position back to the first position to make use of this empty space.' }
  ],
  challengeQuestions: [
    { title: 'Implement Queue using Stacks', description: 'Implement a first in first out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (push, peek, pop, and empty).', difficulty: 'Easy' }
  ]
};

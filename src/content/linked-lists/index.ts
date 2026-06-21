import type { ModuleContent } from '../../types/content';

export const linkedListContent: ModuleContent = {
  id: 'linked-lists',
  title: 'Linked Lists',
  chapterReference: 'Chapter 6: Linked Lists',
  theory: {
    definition: 'A linked list is a linear collection of data elements, called nodes, where the linear order is given by means of pointers. We cover Singly, Doubly, and Circular Linked Lists.',
    representation: 'Singly Linked Lists maintain a `START` pointer and each node has `INFO` and `NEXT`. Doubly Linked Lists have an additional `PREV` pointer. Circular Linked Lists have the last node point back to `START` instead of `NULL`.',
    operations: [
      { name: 'Traversing', description: 'Accessing each node of the list exactly once.' },
      { name: 'Insertion', description: 'Adding a new node at the beginning, end, or a specific position.' },
      { name: 'Deletion', description: 'Removing a node from the beginning, end, or a specific position.' },
      { name: 'Searching', description: 'Finding the location of a node with a given value.' },
      { name: 'Updating', description: 'Modifying the contents of a specific node.' },
      { name: 'Reversal', description: 'Reversing the links of the list so the last node becomes the new head.' }
    ]
  },
  complexity: {
    time: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
    space: 'O(n)'
  },
  applications: [
    'Implementation of stacks and queues.',
    'Implementation of graphs (Adjacency List representation).',
    'Browser history (Doubly Linked List).',
    'Round-robin scheduling (Circular Linked List).'
  ],
  algorithms: {
    singly_traverse: {
      name: 'Singly: Traverse',
      pseudocode: [
        'Step 1: SET PTR = START',
        'Step 2: Repeat Steps 3 and 4 while PTR != NULL',
        'Step 3:     Apply process to INFO[PTR]',
        'Step 4:     SET PTR = NEXT[PTR]',
        '        [END OF LOOP]',
        'Step 5: EXIT'
      ]
    },
    singly_insert_beg: {
      name: 'Singly: Insert at Beginning',
      pseudocode: [
        'Step 1: IF AVAIL == NULL',
        '            Write OVERFLOW',
        '            Go to Step 7',
        '        [END OF IF]',
        'Step 2: SET NEW_NODE = AVAIL',
        'Step 3: SET AVAIL = NEXT[AVAIL]',
        'Step 4: SET INFO[NEW_NODE] = VAL',
        'Step 5: SET NEXT[NEW_NODE] = START',
        'Step 6: SET START = NEW_NODE',
        'Step 7: EXIT'
      ]
    },
    singly_insert_end: {
      name: 'Singly: Insert at End',
      pseudocode: [
        'Step 1: IF AVAIL == NULL',
        '            Write OVERFLOW',
        '            Go to Step 9',
        '        [END OF IF]',
        'Step 2: SET NEW_NODE = AVAIL',
        'Step 3: SET AVAIL = NEXT[AVAIL]',
        'Step 4: SET INFO[NEW_NODE] = VAL',
        'Step 5: SET NEXT[NEW_NODE] = NULL',
        'Step 6: SET PTR = START',
        'Step 7: Repeat while NEXT[PTR] != NULL',
        '            SET PTR = NEXT[PTR]',
        '        [END OF LOOP]',
        'Step 8: SET NEXT[PTR] = NEW_NODE',
        'Step 9: EXIT'
      ]
    },
    singly_insert_pos: {
      name: 'Singly: Insert at Position',
      pseudocode: [
        'Step 1: IF AVAIL == NULL',
        '            Write OVERFLOW',
        '            Go to Step 10',
        '        [END OF IF]',
        'Step 2: SET NEW_NODE = AVAIL',
        'Step 3: SET AVAIL = NEXT[AVAIL]',
        'Step 4: SET INFO[NEW_NODE] = VAL',
        'Step 5: SET PTR = START',
        'Step 6: SET PREPTR = PTR',
        'Step 7: Repeat while PTR.VAL != TARGET_VAL',
        '            SET PREPTR = PTR',
        '            SET PTR = NEXT[PTR]',
        '        [END OF LOOP]',
        'Step 8: SET NEXT[PREPTR] = NEW_NODE',
        'Step 9: SET NEXT[NEW_NODE] = PTR',
        'Step 10: EXIT'
      ]
    },
    singly_delete_beg: {
      name: 'Singly: Delete from Beginning',
      pseudocode: [
        'Step 1: IF START == NULL',
        '            Write UNDERFLOW',
        '            Go to Step 5',
        '        [END OF IF]',
        'Step 2: SET PTR = START',
        'Step 3: SET START = NEXT[START]',
        'Step 4: FREE PTR',
        'Step 5: EXIT'
      ]
    },
    singly_delete_end: {
      name: 'Singly: Delete from End',
      pseudocode: [
        'Step 1: IF START == NULL',
        '            Write UNDERFLOW',
        '            Go to Step 8',
        '        [END OF IF]',
        'Step 2: SET PTR = START',
        'Step 3: SET PREPTR = PTR',
        'Step 4: Repeat while NEXT[PTR] != NULL',
        '            SET PREPTR = PTR',
        '            SET PTR = NEXT[PTR]',
        '        [END OF LOOP]',
        'Step 5: SET NEXT[PREPTR] = NULL',
        'Step 6: FREE PTR',
        'Step 7: EXIT'
      ]
    },
    singly_delete_pos: {
      name: 'Singly: Delete specific node',
      pseudocode: [
        'Step 1: IF START == NULL',
        '            Write UNDERFLOW',
        '            Go to Step 8',
        '        [END OF IF]',
        'Step 2: SET PTR = START',
        'Step 3: SET PREPTR = PTR',
        'Step 4: Repeat while INFO[PTR] != TARGET_VAL',
        '            SET PREPTR = PTR',
        '            SET PTR = NEXT[PTR]',
        '        [END OF LOOP]',
        'Step 5: SET NEXT[PREPTR] = NEXT[PTR]',
        'Step 6: FREE PTR',
        'Step 7: EXIT'
      ]
    },
    singly_search: {
      name: 'Singly: Search',
      pseudocode: [
        'Step 1: SET PTR = START',
        'Step 2: Repeat while PTR != NULL',
        'Step 3:     IF INFO[PTR] == VAL',
        '                Write "FOUND AT PTR"',
        '                Go to Step 6',
        '            [END OF IF]',
        'Step 4:     SET PTR = NEXT[PTR]',
        '        [END OF LOOP]',
        'Step 5: Write "NOT FOUND"',
        'Step 6: EXIT'
      ]
    },
    singly_update: {
      name: 'Singly: Update',
      pseudocode: [
        'Step 1: SET PTR = START',
        'Step 2: Repeat while PTR != NULL',
        'Step 3:     IF INFO[PTR] == TARGET_VAL',
        '                SET INFO[PTR] = NEW_VAL',
        '                Go to Step 6',
        '            [END OF IF]',
        'Step 4:     SET PTR = NEXT[PTR]',
        '        [END OF LOOP]',
        'Step 5: Write "NODE NOT FOUND"',
        'Step 6: EXIT'
      ]
    },
    singly_reverse: {
      name: 'Singly: Reverse',
      pseudocode: [
        'Step 1: SET PREV = NULL',
        'Step 2: SET CURRENT = START',
        'Step 3: SET NEXT_NODE = NULL',
        'Step 4: Repeat while CURRENT != NULL',
        '            SET NEXT_NODE = NEXT[CURRENT]',
        '            SET NEXT[CURRENT] = PREV',
        '            SET PREV = CURRENT',
        '            SET CURRENT = NEXT_NODE',
        '        [END OF LOOP]',
        'Step 5: SET START = PREV',
        'Step 6: EXIT'
      ]
    },
    doubly_traverse: {
      name: 'Doubly: Traverse Forward',
      pseudocode: [
        'Step 1: SET PTR = START',
        'Step 2: Repeat while PTR != NULL',
        'Step 3:     Apply process to INFO[PTR]',
        'Step 4:     SET PTR = NEXT[PTR]',
        '        [END OF LOOP]',
        'Step 5: EXIT'
      ]
    },
    circular_traverse: {
      name: 'Circular: Traverse',
      pseudocode: [
        'Step 1: IF START == NULL',
        '            Write "LIST IS EMPTY"',
        '            Go to Step 6',
        '        [END OF IF]',
        'Step 2: SET PTR = START',
        'Step 3: Repeat',
        '            Apply process to INFO[PTR]',
        '            SET PTR = NEXT[PTR]',
        'Step 4: while PTR != START',
        'Step 5: EXIT'
      ]
    }
  },
  interviewQuestions: [
    { question: 'What is the main advantage of a Doubly Linked List over a Singly Linked List?', answer: 'A doubly linked list allows traversal in both directions, making operations like deletion of a given node much easier and faster, as we don\'t need to traverse from the start to find the previous node.' }
  ],
  challengeQuestions: [
    { title: 'Reverse a Doubly Linked List', description: 'Reverse a doubly linked list by swapping the next and prev pointers of every node.', difficulty: 'Medium' }
  ]
};

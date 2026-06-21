import type { ModuleContent } from '../../types/content';

export const stacksContent: ModuleContent = {
  id: 'stacks',
  title: 'Stacks',
  chapterReference: 'Chapter 7: Stacks',
  theory: {
    definition: 'A stack is a linear data structure in which addition of new elements or deletion of existing elements takes place only at one end known as the top of the stack. It follows the LIFO (Last In First Out) principle.',
    representation: 'A stack can be implemented using an array or a linked list. In an array representation, a variable TOP keeps track of the index of the top-most element. When TOP == -1, the stack is empty. When TOP == MAX - 1, the stack is full (Overflow).',
    operations: [
      { name: 'PUSH', description: 'Adding a new element to the top of the stack.' },
      { name: 'POP', description: 'Removing the top-most element from the stack.' },
      { name: 'PEEK', description: 'Returning the value of the top-most element without removing it.' }
    ]
  },
  complexity: {
    time: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)'
    },
    space: 'O(n)'
  },
  applications: [
    'Reversing a string or a list of items.',
    'Evaluation of arithmetic expressions (Postfix/Prefix).',
    'Parenthesis matching in compilers.',
    'Managing function calls and returns (Call Stack).'
  ],
  algorithms: {
    push: {
      name: 'PUSH Operation',
      pseudocode: [
        'Step 1: IF TOP == MAX - 1',
        '            PRINT "OVERFLOW"',
        '            Go to Step 4',
        '        [END OF IF]',
        'Step 2: SET TOP = TOP + 1',
        'Step 3: SET STACK[TOP] = VAL',
        'Step 4: EXIT'
      ]
    },
    pop: {
      name: 'POP Operation',
      pseudocode: [
        'Step 1: IF TOP == -1',
        '            PRINT "UNDERFLOW"',
        '            Go to Step 4',
        '        [END OF IF]',
        'Step 2: SET VAL = STACK[TOP]',
        'Step 3: SET TOP = TOP - 1',
        'Step 4: EXIT'
      ]
    }
  },
  interviewQuestions: [
    { question: 'What is Stack Overflow?', answer: 'Stack overflow occurs when we try to push an element onto a stack that is already full (TOP == MAX - 1).' },
    { question: 'What is Stack Underflow?', answer: 'Stack underflow occurs when we try to pop an element from an empty stack (TOP == -1).' },
    { question: 'How can you implement two stacks in a single array?', answer: 'One stack starts from the beginning of the array (index 0) and grows upwards, while the other starts from the end (index MAX - 1) and grows downwards. Overflow only happens when the two top pointers meet.' }
  ],
  challengeQuestions: [
    { title: 'Valid Parentheses', description: 'Given a string containing just the characters "(", ")", "{", "}", "[" and "]", determine if the input string is valid.', difficulty: 'Easy' },
    { title: 'Evaluate Reverse Polish Notation', description: 'Evaluate the value of an arithmetic expression in Reverse Polish Notation (Postfix).', difficulty: 'Medium' }
  ]
};

import type { ModuleContent } from '../../types/content';

export const avlContent: ModuleContent = {
  id: 'avl',
  title: 'AVL Tree',
  chapterReference: 'Chapter 10: Trees',
  theory: {
    definition: 'An AVL tree is a self-balancing Binary Search Tree (BST) where the difference between heights of left and right subtrees for any node cannot be more than one. This ensures predictable O(log n) performance for all operations.',
    representation: 'Nodes contain a value, left/right pointers, and a height value. The "Balance Factor" is calculated as: left subtree height - right subtree height. For a tree to be balanced, the balance factor for every node must be -1, 0, or 1.',
    operations: [
      { name: 'Searching', description: 'It is same as normal Binary Search Tree (BST) as an AVL Tree is always a BST. So we can use the same implementation as BST. The advantage here is time complexity is O(log n).' },
      { name: 'Insertion', description: 'It does rotations along with normal BST insertion to make sure that the balance factor of the impacted nodes is less than or equal to 1 after insertion.' },
      { name: 'Deletion', description: 'It also does rotations along with normal BST deletion to make sure that the balance factor of the impacted nodes is less than or equal to 1 after deletion.' },
      { name: 'LL Rotation (Right Rotation)', description: 'Occurs when a node is inserted into the left subtree of the left child, causing the balance factor to become > +1. Fix: Perform a single right rotation.' },
      { name: 'RR Rotation (Left Rotation)', description: 'Occurs when a node is inserted into the right subtree of the right child, making the balance factor < -1. Fix: Perform a single left rotation.' },
      { name: 'LR Rotation (Left-Right)', description: 'Occurs when a node is inserted into the right subtree of the left child, which disturbs the balance factor of an ancestor node, making it left-heavy. Fix: Perform a left rotation on the left child, followed by a right rotation on the node.' },
      { name: 'RL Rotation (Right-Left)', description: 'Occurs when a node is inserted into the left subtree of the right child, which disturbs the balance factor of an ancestor node, making it right-heavy. Fix: Perform a right rotation on the right child, followed by a left rotation on the node.' }
    ]
  },
  complexity: {
    time: {
      best: 'O(log n)',
      average: 'O(log n)',
      worst: 'O(log n)'
    },
    space: 'O(n) - to store the nodes'
  },
  applications: [
    'Database Indexing: Where frequent data lookups occur and data is mostly static.',
    'In-memory sort operations and sets: Whenever you need an ordered data structure.',
    'Real-time environment: Where predictable and consistent performance is required over the sometimes unbalanced BST.'
  ],
  algorithms: {
    insert: {
      name: 'Insertion & Rebalancing',
      pseudocode: [
        'Step 1: Perform standard BST insertion.',
        'Step 2: Update the height of the current node.',
        'Step 3: Get the balance factor (BF) of the current node.',
        'Step 4: IF BF > 1 AND value < node.left.value:',
        '            RETURN RightRotate(node)',
        'Step 5: IF BF < -1 AND value > node.right.value:',
        '            RETURN LeftRotate(node)',
        'Step 6: IF BF > 1 AND value > node.left.value:',
        '            node.left = LeftRotate(node.left)',
        '            RETURN RightRotate(node)',
        'Step 7: IF BF < -1 AND value < node.right.value:',
        '            node.right = RightRotate(node.right)',
        '            RETURN LeftRotate(node)'
      ]
    }
  },
  interviewQuestions: [
    { question: 'Why use AVL Trees over Red-Black Trees?', answer: 'AVL trees are more strictly balanced than Red-Black trees, leading to slightly faster lookups. However, this strict balancing causes slower insertions and deletions because more rotations may be required.' },
    { question: 'What is the maximum height of an AVL tree with n nodes?', answer: 'The maximum height is approximately 1.44 * log2(n). This is strictly bounded compared to a standard BST which can degrade to O(n) height.' },
    { question: 'Can an AVL tree have a balance factor of 2?', answer: 'During insertion or deletion, a balance factor can momentarily become 2 or -2, but the tree immediately performs rotations to restore the balance factor back to -1, 0, or 1.' }
  ],
  challengeQuestions: [
    { title: 'Verify AVL Property', description: 'Write a function to determine if a given binary tree is a valid AVL tree.', difficulty: 'Medium' },
    { title: 'Count Nodes in Range', description: 'Given an AVL tree, count the number of nodes whose values fall within a specific range [low, high].', difficulty: 'Medium' }
  ]
};

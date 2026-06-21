import type { ModuleContent } from '../../types/content';

export const bstContent: ModuleContent = {
  id: 'bst',
  title: 'Binary Search Trees (BST)',
  chapterReference: 'Chapter 10: Trees',
  theory: {
    definition: 'A binary search tree is a binary tree in which all nodes in the left sub-tree of a node N contain values less than N\'s value, and all nodes in the right sub-tree contain values greater than N\'s value.',
    representation: 'A BST is typically represented using a linked representation. Each node contains three parts: an INFO field (the data), a LEFT pointer (address of the left child), and a RIGHT pointer (address of the right child).',
    operations: [
      { name: 'Search', description: 'Finding the location of a node with a specific value.' },
      { name: 'Insertion', description: 'Adding a new node to the tree while maintaining the BST property.' },
      { name: 'Deletion', description: 'Removing a node from the tree and rearranging pointers to preserve the BST property.' },
      { name: 'Inorder Traversal', description: 'Visits nodes in Left, Root, Right order. Yields sorted keys.' },
      { name: 'Preorder Traversal', description: 'Visits nodes in Root, Left, Right order. Useful for cloning or copying a tree.' },
      { name: 'Postorder Traversal', description: 'Visits nodes in Left, Right, Root order. Useful for tree deletion / bottom-up calculations.' }
    ]
  },
  complexity: {
    time: {
      best: 'O(log n)',
      average: 'O(log n)',
      worst: 'O(n)'
    },
    space: 'O(n) - O(h) for recursion stack'
  },
  applications: [
    'Used to implement efficient dictionary problems.',
    'Used in database indexing to speed up search queries.',
    'Used to implement routing tables in network routers.'
  ],
  algorithms: {
    search: {
      name: 'Searching in BST',
      pseudocode: [
        'Step 1: IF ROOT == NULL',
        '            Write "Tree is Empty"',
        '            RETURN NULL',
        '        [END OF IF]',
        'Step 2: SET PTR = ROOT',
        'Step 3: Repeat while PTR != NULL',
        '            IF VAL == PTR->INFO',
        '                RETURN PTR',
        '            ELSE IF VAL < PTR->INFO',
        '                SET PTR = PTR->LEFT',
        '            ELSE',
        '                SET PTR = PTR->RIGHT',
        '            [END OF IF]',
        '        [END OF LOOP]',
        'Step 4: Write "Value not found"',
        'Step 5: RETURN NULL'
      ]
    },
    insert: {
      name: 'Insertion in BST',
      pseudocode: [
        'Step 1: Allocate memory for NEW_NODE',
        'Step 2: SET NEW_NODE->INFO = VAL, NEW_NODE->LEFT = NULL, NEW_NODE->RIGHT = NULL',
        'Step 3: IF ROOT == NULL',
        '            SET ROOT = NEW_NODE',
        '            Go to Step 6',
        '        [END OF IF]',
        'Step 4: SET PTR = ROOT',
        'Step 5: Repeat while PTR != NULL',
        '            SET PAR = PTR',
        '            IF VAL < PTR->INFO',
        '                SET PTR = PTR->LEFT',
        '            ELSE',
        '                SET PTR = PTR->RIGHT',
        '            [END OF IF]',
        '        [END OF LOOP]',
        'Step 6: IF VAL < PAR->INFO',
        '            SET PAR->LEFT = NEW_NODE',
        '        ELSE',
        '            SET PAR->RIGHT = NEW_NODE',
        '        [END OF IF]',
        'Step 7: EXIT'
      ]
    },
    delete: {
      name: 'Deletion in BST',
      pseudocode: [
        'Step 1: IF ROOT == NULL',
        '            Write "Tree is Empty"',
        '            EXIT',
        '        [END OF IF]',
        'Step 2: Find the node to be deleted (PTR) and its parent (PAR)',
        'Step 3: IF PTR has no children (Leaf node)',
        '            IF PAR->LEFT == PTR',
        '                SET PAR->LEFT = NULL',
        '            ELSE',
        '                SET PAR->RIGHT = NULL',
        '            [END OF IF]',
        '            FREE PTR',
        'Step 4: IF PTR has one child',
        '            SET CHILD = PTR->LEFT != NULL ? PTR->LEFT : PTR->RIGHT',
        '            IF PAR->LEFT == PTR',
        '                SET PAR->LEFT = CHILD',
        '            ELSE',
        '                SET PAR->RIGHT = CHILD',
        '            [END OF IF]',
        '            FREE PTR',
        'Step 5: IF PTR has two children',
        '            Find Inorder Successor (MIN node in right subtree)',
        '            Replace PTR->INFO with Successor->INFO',
        '            Delete the Successor node using rules in Step 3 or 4',
        'Step 6: EXIT'
      ]
    },
    inorder: {
      name: 'Inorder Traversal',
      pseudocode: [
        'Step 1: IF TREE != NULL',
        '            INORDER(TREE->LEFT)',
        '            Write TREE->INFO',
        '            INORDER(TREE->RIGHT)',
        '        [END OF IF]',
        'Step 2: EXIT'
      ]
    },
    preorder: {
      name: 'Preorder Traversal',
      pseudocode: [
        'Step 1: IF TREE != NULL',
        '            Write TREE->INFO',
        '            PREORDER(TREE->LEFT)',
        '            PREORDER(TREE->RIGHT)',
        '        [END OF IF]',
        'Step 2: EXIT'
      ]
    },
    postorder: {
      name: 'Postorder Traversal',
      pseudocode: [
        'Step 1: IF TREE != NULL',
        '            POSTORDER(TREE->LEFT)',
        '            POSTORDER(TREE->RIGHT)',
        '            Write TREE->INFO',
        '        [END OF IF]',
        'Step 2: EXIT'
      ]
    }
  },
  interviewQuestions: [
    { question: 'What is the worst-case time complexity of searching in a BST?', answer: 'O(n). This occurs when the tree is skewed (either entirely left-sided or right-sided), effectively degenerating into a linked list.' },
    { question: 'Which traversal of a BST gives elements in sorted order?', answer: 'In-order traversal visits the left sub-tree, then the root, then the right sub-tree, which naturally processes the elements in ascending sorted order.' },
    { question: 'How is deletion handled when the node has two children?', answer: 'The node is replaced by its in-order predecessor (maximum value in left sub-tree) or in-order successor (minimum value in right sub-tree), and then that predecessor/successor is deleted from its original position.' }
  ],
  challengeQuestions: [
    { title: 'Validate Binary Search Tree', description: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST).', difficulty: 'Medium' },
    { title: 'Lowest Common Ancestor of a BST', description: 'Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST.', difficulty: 'Medium' }
  ]
};

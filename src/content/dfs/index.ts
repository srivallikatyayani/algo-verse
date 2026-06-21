import type { ModuleContent } from '../../types/content';

export const dfsContent: ModuleContent = {
  id: 'dfs',
  title: 'Depth First Search (DFS)',
  chapterReference: 'Chapter 11: Graphs',
  theory: {
    definition: 'In Depth First Search (DFS) for a graph, we traverse all adjacent vertices one by one. When we traverse an adjacent vertex, we completely finish the traversal of all vertices reachable through that adjacent vertex before moving to the next adjacent vertex. This is similar to Preorder Traversal of Binary Tree. The key difference is that, unlike trees, graphs may contain cycles (a node may be visited more than once). To avoid processing a node multiple times, we use a boolean visited array.',
    representation: 'Graphs can be represented using an Adjacency Matrix or an Adjacency List. DFS uses an auxiliary Stack data structure (either explicitly or via the recursion call stack) to keep track of vertices to be explored. A Visited set is used to ensure no vertex is processed more than once.',
    operations: [
      { name: 'Stack Initialization', description: 'Push the starting source node onto the stack.' },
      { name: 'Pop & Visit', description: 'Pop the top element from the stack, mark it as visited, and add it to the traversal list.' },
      { name: 'Neighbor Exploration', description: 'For each adjacent neighbor of the popped node, if it is unvisited, push it onto the stack. DFS explores as deep as possible before backtracking.' },
      { name: 'Disconnected Components', description: 'In a disconnected graph, iterate through all vertices; if any vertex is unvisited, perform DFS from that vertex to cover every connected component.' }
    ]
  },
  complexity: {
    time: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)'
    },
    space: 'O(V + E) - for the visited array and recursion/stack'
  },
  applications: [
    'Cycle Detection: DFS can detect cycles in both directed and undirected graphs.',
    'Topological Sorting: Used in scheduling jobs from given dependencies among jobs.',
    'Path Finding: Finding a path between two vertices in a graph.',
    'Strongly Connected Components: Used with Kosaraju\'s or Tarjan\'s algorithm.',
    'Solving Puzzles: Backtracking-based puzzle solving (e.g., Sudoku, N-Queens).',
    'Maze Generation & Solving: DFS is used to generate and solve mazes.'
  ],
  algorithms: {
    dfs: {
      name: 'Depth First Search',
      pseudocode: [
        'Step 1: IF GRAPH is Empty',
        '            RETURN',
        '        [END OF IF]',
        'Step 2: Initialize STACK S and VISITED set/array',
        'Step 3: Push START_NODE onto S',
        'Step 4: Repeat while S is not empty',
        '            SET CURR = Pop from S',
        '            IF CURR is already VISITED',
        '                CONTINUE (skip to next iteration)',
        '            [END OF IF]',
        '            Mark CURR as VISITED',
        '            Write CURR->INFO (Visit node)',
        '            For each neighbor NEIGH of CURR (in reverse)',
        '                IF NEIGH is not in VISITED',
        '                    Push NEIGH onto S',
        '                [END OF IF]',
        '            [END OF LOOP]',
        '        [END OF LOOP]',
        'Step 5: EXIT'
      ]
    }
  },
  interviewQuestions: [
    { question: 'What is the main difference between DFS and BFS?', answer: 'DFS explores as deep as possible along each branch before backtracking (uses a Stack/Recursion), while BFS explores level-by-level (uses a Queue). DFS may not find the shortest path in an unweighted graph, but BFS always does.' },
    { question: 'How do you handle cycles in DFS?', answer: 'By maintaining a visited set/array. Before processing any node, we check if it has already been visited. If yes, we skip it to avoid infinite loops.' },
    { question: 'Can DFS detect cycles in a graph?', answer: 'Yes. In an undirected graph, if DFS finds an adjacent vertex that is already visited and is not the parent, there is a cycle. In a directed graph, a back edge (edge to an ancestor in the DFS tree) indicates a cycle.' },
    { question: 'What is the space complexity of DFS?', answer: 'O(V + E). An extra visited array of size V is required, and the stack (or recursion call stack) can grow up to O(V) in the worst case for a skewed graph.' }
  ],
  challengeQuestions: [
    { title: 'Number of Islands', description: 'Given a 2D grid map of "1"s (land) and "0"s (water), count the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.', difficulty: 'Medium' },
    { title: 'Detect Cycle in a Directed Graph', description: 'Given a directed graph, check whether the graph contains a cycle or not using DFS.', difficulty: 'Medium' },
    { title: 'Course Schedule', description: 'There are a total of numCourses courses you have to take. Some courses have prerequisites. Determine if it is possible to finish all courses (i.e., no cyclic dependencies).', difficulty: 'Medium' }
  ]
};

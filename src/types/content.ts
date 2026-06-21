export interface ModuleContent {
  id: string;
  title: string;
  chapterReference: string;
  theory: {
    definition: string;
    representation: string;
    operations: { name: string; description: string }[];
  };
  complexity: {
    time: {
      best: string;
      average: string;
      worst: string;
    };
    space: string;
  };
  applications: string[];
  algorithms: {
    [key: string]: {
      name: string;
      pseudocode: string[];
      complexity?: {
        time: {
          best: string;
          average: string;
          worst: string;
        };
        space: string;
      };
    }
  };
  interviewQuestions: { question: string; answer: string }[];
  challengeQuestions: { title: string; description: string; difficulty: string }[];
}

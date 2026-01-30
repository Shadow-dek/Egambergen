
export interface Task {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  priority: 'low' | 'medium' | 'high';
  estimatedHours: number;
  completed: boolean;
}

export interface StudyPlan {
  dailyGoals: string[];
  schedule: {
    time: string;
    activity: string;
    type: 'study' | 'break' | 'review';
  }[];
  tips: string;
}

export interface ProgressData {
  day: string;
  hours: number;
  efficiency: number;
}

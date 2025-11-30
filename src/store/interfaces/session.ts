
export interface ISession {
  _id?: string;
  userId?: string;
  role: string;
  experience: number;
  topicsToFocus: string;
  noOfQuestions: number;
  conversation: string | null;
  createdAt?: Date;
}

export type TCreateSession = Pick<ISession,"role"|"experience"|"topicsToFocus"|"noOfQuestions">
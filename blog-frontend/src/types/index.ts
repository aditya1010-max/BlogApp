// src/types/index.ts
export interface Post {
  _id: string;
  title: string;
  content: string;
  author: {
    _id: string;
    username: string;
  };
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}
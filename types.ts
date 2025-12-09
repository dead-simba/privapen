export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Folder {
  id: string;
  userId: string;
  parentId: string | null;
  name: string;
  createdAt: number;
}

export interface Snippet {
  id: string;
  code: string;
  isPrivate: boolean;
  createdAt: number;
  title: string;
  userId?: string; // Optional: Guest snippets have no userId
  parentId?: string | null; // Optional: Folder ID
}

export interface StoredSnippet extends Snippet {
  passwordHash?: string; // Only present if isPrivate is true
}

export interface SnippetMetadata {
  id: string;
  isPrivate: boolean;
  title: string;
  createdAt: number;
  userId?: string;
}

export interface CreateSnippetRequest {
  code: string;
  title: string;
  isPrivate: boolean;
  password?: string;
  userId?: string;
  parentId?: string | null;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export type FileSystemItem = 
  | { type: 'folder'; data: Folder; children: FileSystemItem[] }
  | { type: 'snippet'; data: SnippetMetadata };

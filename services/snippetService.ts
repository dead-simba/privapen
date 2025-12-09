import { StoredSnippet, CreateSnippetRequest, SnippetMetadata, ApiResponse, Folder, FileSystemItem } from '../types';

const SNIPPET_KEY = 'privapen_snippets';
const FOLDER_KEY = 'privapen_folders';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const mockHash = (pwd: string) => `hash_${btoa(pwd).split('').reverse().join('')}`;

const getStore = (): Record<string, StoredSnippet> => {
  try {
    const raw = localStorage.getItem(SNIPPET_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
};

const getFolders = (): Record<string, Folder> => {
  try {
    const raw = localStorage.getItem(FOLDER_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
};

const saveStore = (data: Record<string, StoredSnippet>) => localStorage.setItem(SNIPPET_KEY, JSON.stringify(data));
const saveFolders = (data: Record<string, Folder>) => localStorage.setItem(FOLDER_KEY, JSON.stringify(data));

export const SnippetService = {
  
  create: async (req: CreateSnippetRequest): Promise<ApiResponse<{ id: string }>> => {
    await delay(600);
    const id = Math.random().toString(36).substring(2, 8);
    const store = getStore();

    const newSnippet: StoredSnippet = {
      id,
      title: req.title || 'Untitled Snippet',
      code: req.code,
      isPrivate: req.isPrivate,
      createdAt: Date.now(),
      userId: req.userId,
      parentId: req.parentId,
      passwordHash: req.isPrivate && req.password ? mockHash(req.password) : undefined
    };

    store[id] = newSnippet;
    saveStore(store);
    return { success: true, data: { id } };
  },

  update: async (id: string, code: string): Promise<ApiResponse<void>> => {
    await delay(300);
    const store = getStore();
    if (store[id]) {
        store[id].code = code;
        saveStore(store);
        return { success: true };
    }
    return { success: false, error: 'Snippet not found' };
  },

  createFolder: async (name: string, userId: string, parentId: string | null): Promise<ApiResponse<Folder>> => {
    await delay(200);
    const folders = getFolders();
    const id = Math.random().toString(36).substring(2, 10);
    
    const newFolder: Folder = {
        id,
        userId,
        name,
        parentId,
        createdAt: Date.now()
    };
    
    folders[id] = newFolder;
    saveFolders(folders);
    return { success: true, data: newFolder };
  },

  deleteFolder: async (folderId: string): Promise<ApiResponse<void>> => {
    // Note: In a real app, this should recursively delete or move children.
    // Here we just delete the folder entry.
    const folders = getFolders();
    delete folders[folderId];
    saveFolders(folders);
    return { success: true };
  },

  getMetadata: async (id: string): Promise<ApiResponse<SnippetMetadata>> => {
    await delay(400);
    const store = getStore();
    const snippet = store[id];

    if (!snippet) return { success: false, error: 'Snippet not found' };

    return {
      success: true,
      data: {
        id: snippet.id,
        isPrivate: snippet.isPrivate,
        title: snippet.title,
        createdAt: snippet.createdAt,
        userId: snippet.userId
      }
    };
  },

  getPublicContent: async (id: string): Promise<ApiResponse<{ code: string }>> => {
    await delay(400);
    const store = getStore();
    const snippet = store[id];

    if (!snippet) return { success: false, error: 'Snippet not found' };
    if (snippet.isPrivate) return { success: false, error: 'Access denied. Password required.' };

    return { success: true, data: { code: snippet.code } };
  },

  getUserFileSystem: async (userId: string): Promise<ApiResponse<FileSystemItem[]>> => {
    await delay(300);
    const allSnippets = Object.values(getStore()).filter(s => s.userId === userId);
    const allFolders = Object.values(getFolders()).filter(f => f.userId === userId);

    const buildTree = (parentId: string | null): FileSystemItem[] => {
      const folders = allFolders
        .filter(f => f.parentId === parentId)
        .sort((a, b) => b.createdAt - a.createdAt)
        .map(f => ({
          type: 'folder' as const,
          data: f,
          children: buildTree(f.id)
        }));

      const snippets = allSnippets
        .filter(s => s.parentId === parentId || (!parentId && !s.parentId))
        .sort((a, b) => b.createdAt - a.createdAt)
        .map(s => ({
          type: 'snippet' as const,
          data: {
              id: s.id,
              title: s.title,
              isPrivate: s.isPrivate,
              createdAt: s.createdAt,
              userId: s.userId
          }
        }));

      return [...folders, ...snippets];
    };

    return { success: true, data: buildTree(null) };
  },

  unlock: async (id: string, password: string): Promise<ApiResponse<{ code: string }>> => {
    await delay(800);
    const store = getStore();
    const snippet = store[id];

    if (!snippet) return { success: false, error: 'Snippet not found' };
    if (!snippet.isPrivate) return { success: true, data: { code: snippet.code } };

    const inputHash = mockHash(password);
    if (inputHash === snippet.passwordHash) {
      return { success: true, data: { code: snippet.code } };
    }

    return { success: false, error: 'Invalid password' };
  }
};

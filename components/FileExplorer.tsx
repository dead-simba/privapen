import React, { useState } from 'react';
import { FileSystemItem, Folder, SnippetMetadata } from '../types';
import { ChevronRight, ChevronDown, Folder as FolderIcon, FolderOpen, FileCode, Plus, Trash2, Lock } from 'lucide-react';

interface FileExplorerProps {
  items: FileSystemItem[];
  currentSnippetId: string | null;
  onSelectSnippet: (id: string) => void;
  onCreateFolder: (parentId: string | null) => void;
  onDeleteFolder: (id: string) => void;
}

const FileItem: React.FC<{
  item: FileSystemItem;
  level: number;
  currentSnippetId: string | null;
  onSelectSnippet: (id: string) => void;
  onCreateFolder: (parentId: string | null) => void;
  onDeleteFolder: (id: string) => void;
}> = ({ item, level, currentSnippetId, onSelectSnippet, onCreateFolder, onDeleteFolder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const paddingLeft = `${level * 12 + 12}px`;

  if (item.type === 'folder') {
    return (
      <div>
        <div 
          className="flex items-center justify-between text-slate-300 hover:bg-slate-800/50 hover:text-white cursor-pointer py-1 pr-2 group transition-colors select-none text-sm"
          style={{ paddingLeft }}
          onClick={() => setIsOpen(!isOpen)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex items-center gap-1.5 overflow-hidden">
            {isOpen ? <ChevronDown size={14} className="shrink-0 text-slate-500" /> : <ChevronRight size={14} className="shrink-0 text-slate-500" />}
            {isOpen ? <FolderOpen size={16} className="shrink-0 text-blue-400" /> : <FolderIcon size={16} className="shrink-0 text-blue-400" />}
            <span className="truncate">{item.data.name}</span>
          </div>
          
          <div className={`flex items-center gap-1 ${isHovered ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
             <button 
                onClick={(e) => { e.stopPropagation(); onCreateFolder(item.data.id); }}
                className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-green-400"
                title="New Subfolder"
              >
               <Plus size={12} />
             </button>
          </div>
        </div>
        {isOpen && (
          <div>
             {item.children.length === 0 && (
                 <div className="text-slate-600 text-xs py-1" style={{ paddingLeft: `${(level + 1) * 12 + 28}px` }}>Empty</div>
             )}
            {item.children.map(child => (
              <FileItem 
                key={child.type === 'folder' ? child.data.id : child.data.id}
                item={child}
                level={level + 1}
                currentSnippetId={currentSnippetId}
                onSelectSnippet={onSelectSnippet}
                onCreateFolder={onCreateFolder}
                onDeleteFolder={onDeleteFolder}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div 
      className={`flex items-center gap-2 py-1.5 pr-4 text-sm cursor-pointer border-l-2 transition-all
        ${currentSnippetId === item.data.id 
          ? 'bg-blue-600/10 text-blue-400 border-blue-500' 
          : 'text-slate-400 hover:text-white hover:bg-slate-800/50 border-transparent'
        }`}
      style={{ paddingLeft }}
      onClick={() => onSelectSnippet(item.data.id)}
    >
      <FileCode size={14} className="shrink-0" />
      <span className="truncate flex-1">{item.data.title || 'Untitled'}</span>
      {item.data.isPrivate && <Lock size={10} className="text-amber-500 shrink-0" />}
    </div>
  );
};

export const FileExplorer: React.FC<FileExplorerProps> = (props) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto custom-scrollbar pb-4">
        {props.items.map(item => (
          <FileItem 
            key={item.type === 'folder' ? item.data.id : item.data.id}
            item={item}
            level={0}
            {...props}
          />
        ))}
        {props.items.length === 0 && (
            <div className="p-4 text-center text-slate-500 text-xs">
                No files found. <br/> Create a snippet to get started.
            </div>
        )}
      </div>
    </div>
  );
};

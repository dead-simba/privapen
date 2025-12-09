import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { PreviewFrame } from '../components/PreviewFrame';
import { EmbedModal } from '../components/EmbedModal';
import { SnippetService } from '../services/snippetService';
import { SnippetMetadata } from '../types';
import { Lock, Unlock, AlertCircle, Code2, Copy, Code } from 'lucide-react';

interface ViewSnippetProps {
  snippetId: string;
}

export const ViewSnippet: React.FC<ViewSnippetProps> = ({ snippetId }) => {
  const [loading, setLoading] = useState(true);
  const [metadata, setMetadata] = useState<SnippetMetadata | null>(null);
  const [code, setCode] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [unlocking, setUnlocking] = useState(false);
  const [showEmbedModal, setShowEmbedModal] = useState(false);

  useEffect(() => {
    loadSnippet();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snippetId]);

  const loadSnippet = async () => {
    setLoading(true);
    try {
      // First, get metadata to check privacy
      const metaRes = await SnippetService.getMetadata(snippetId);

      if (!metaRes.success || !metaRes.data) {
        setError(metaRes.error || "Snippet not found");
        setLoading(false);
        return;
      }

      setMetadata(metaRes.data);

      // If public, fetch code immediately
      if (!metaRes.data.isPrivate) {
        const contentRes = await SnippetService.getPublicContent(snippetId);
        if (contentRes.success && contentRes.data) {
          setCode(contentRes.data.code);
        } else {
          setError(contentRes.error || "Failed to load content");
        }
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setUnlocking(true);
    setError('');

    try {
      const result = await SnippetService.unlock(snippetId, password);
      if (result.success && result.data) {
        setCode(result.data.code);
      } else {
        setError(result.error || "Incorrect password");
      }
    } catch (err) {
      setError("Unlock failed");
    } finally {
      setUnlocking(false);
    }
  };

  const CreateOwnButton = () => (
    <Button
      variant="secondary"
      onClick={() => window.location.hash = ''}
      className="text-xs"
      icon={<Code2 size={14} />}
    >
      Create Your Own
    </Button>
  );

  const handleFork = () => {
    if (code) {
      // Store the code in sessionStorage to pass to the editor
      sessionStorage.setItem('forkedCode', code);
      sessionStorage.setItem('forkedTitle', `Fork of ${metadata?.title || 'Untitled'}`);
      window.location.hash = '';
    }
  };

  if (loading) {
    return (
      <Layout hideNav>
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-400">Loading snippet...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error && !metadata) {
    return (
      <Layout actions={<CreateOwnButton />}>
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 text-red-500 mb-6">
              <AlertCircle size={32} />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Whoops!</h1>
            <p className="text-slate-400 mb-6">{error}</p>
            <Button onClick={() => window.location.hash = ''}>Go Home</Button>
          </div>
        </div>
      </Layout>
    );
  }

  // Locked State
  if (metadata?.isPrivate && !code) {
    return (
      <Layout actions={<CreateOwnButton />}>
        <div className="flex-1 flex items-center justify-center p-4 bg-slate-900">
          <div className="w-full max-w-md bg-surface border border-slate-700 rounded-xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 mb-4">
                <Lock size={32} />
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">Restricted Access</h1>
              <p className="text-slate-400">
                "{metadata.title}" is password protected.
              </p>
            </div>

            <form onSubmit={handleUnlock} className="space-y-4">
              <Input
                type="password"
                placeholder="Enter password to unlock"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className="text-center tracking-widest"
              />

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-400 text-sm">
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}

              <Button
                type="submit"
                className="w-full"
                isLoading={unlocking}
                icon={<Unlock size={16} />}
              >
                Unlock Content
              </Button>
            </form>
          </div>
        </div>
      </Layout>
    );
  }

  // Unlocked / Public State
  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Minimal Header for Viewer */}
      <div className="h-14 bg-slate-900 border-b border-slate-700 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-slate-800 p-1.5 rounded text-white">
            <Code2 size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-medium text-sm leading-tight">{metadata?.title}</span>
            <span className="text-slate-500 text-xs leading-tight">Read-only view</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            onClick={() => setShowEmbedModal(true)}
            className="text-xs"
            icon={<Code size={14} />}
          >
            Embed
          </Button>
          <Button
            variant="ghost"
            onClick={handleFork}
            className="text-xs"
            icon={<Copy size={14} />}
          >
            Fork
          </Button>
          <CreateOwnButton />
        </div>
      </div>

      {/* Full Screen Preview */}
      <div className="flex-1 relative bg-white">
        <PreviewFrame code={code || ''} className="absolute inset-0" title={metadata?.title} />
      </div>

      {/* Embed Modal */}
      {showEmbedModal && metadata && (
        <EmbedModal
          snippetId={snippetId}
          title={metadata.title}
          onClose={() => setShowEmbedModal(false)}
        />
      )}
    </div>
  );
};
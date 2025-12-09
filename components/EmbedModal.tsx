import React, { useState } from 'react';
import { Button } from './Button';
import { X, Copy, CheckCircle } from 'lucide-react';

interface EmbedModalProps {
    snippetId: string;
    title: string;
    onClose: () => void;
}

export const EmbedModal: React.FC<EmbedModalProps> = ({ snippetId, title, onClose }) => {
    const [copied, setCopied] = useState(false);

    const embedCode = `<iframe 
  src="${window.location.origin}/#/s/${snippetId}" 
  title="${title}"
  style="width: 100%; height: 500px; border: 1px solid #ccc; border-radius: 8px;"
  sandbox="allow-scripts allow-same-origin"
></iframe>`;

    const handleCopy = () => {
        navigator.clipboard.writeText(embedCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-surface border border-slate-700 w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-white">Embed Code</h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <p className="text-slate-400 text-sm mb-4">
                        Copy this code to embed the snippet on your website:
                    </p>

                    <div className="bg-slate-950 rounded-lg border border-slate-800 p-4 mb-4">
                        <pre className="text-xs text-slate-300 font-mono overflow-x-auto whitespace-pre-wrap break-all">
                            {embedCode}
                        </pre>
                    </div>

                    <div className="flex gap-3">
                        <Button variant="ghost" onClick={onClose} className="flex-1">
                            Close
                        </Button>
                        <Button
                            onClick={handleCopy}
                            className="flex-1"
                            icon={copied ? <CheckCircle size={16} /> : <Copy size={16} />}
                        >
                            {copied ? 'Copied!' : 'Copy Code'}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

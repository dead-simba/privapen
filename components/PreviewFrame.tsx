import React, { useEffect, useRef } from 'react';

interface PreviewFrameProps {
  code: string;
  className?: string;
  title?: string;
}

export const PreviewFrame: React.FC<PreviewFrameProps> = ({ code, className = '', title = 'Preview' }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // We create a fresh update whenever code changes to ensure scripts re-run if needed
    // However, in a real split-pane editor, we might want to debounce this in the parent.
  }, [code]);

  return (
    <div className={`w-full h-full bg-white rounded-md overflow-hidden ${className}`}>
      <iframe
        ref={iframeRef}
        title={title}
        srcDoc={code}
        className="w-full h-full border-none"
        sandbox="allow-scripts allow-modals allow-forms allow-same-origin allow-popups"
        // Security: We allow scripts, but since we serve via srcDoc on the same domain in this demo,
        // we trust the content creator. In a production app, serve preview from a separate subdomain (e.g. user-content.myapp.com).
      />
    </div>
  );
};
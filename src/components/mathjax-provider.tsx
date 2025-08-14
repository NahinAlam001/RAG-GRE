
'use client';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

declare global {
    interface Window {
      MathJax: {
        config: any;
        startup: any;
        typeset: () => void;
        typesetPromise: () => Promise<void>;
      };
    }
  }

const MathJaxContext = createContext({
    typeset: () => {},
});

export const useMathJax = () => useContext(MathJaxContext);

export const MathJaxProvider = ({ children }: { children: ReactNode }) => {
    const [isMathJaxReady, setIsMathJaxReady] = useState(false);

    useEffect(() => {
        window.MathJax = {
          config: {
            tex: {
              inlineMath: [['$', '$'], ['\\(', '\\)']],
              displayMath: [['$$', '$$'], ['\\[', '\\]']],
              processEscapes: true,
            },
            svg: {
              fontCache: 'global'
            }
          },
          startup: {
            ready: () => {
              window.MathJax.startup.defaultReady();
              setIsMathJaxReady(true);
            }
          }
        } as any;
    
        const script = document.createElement('script');
        script.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js";
        script.async = true;
        document.head.appendChild(script);

        return () => {
            document.head.removeChild(script);
        };
    }, []);

    const typeset = () => {
        if (isMathJaxReady && typeof window.MathJax.typesetPromise === 'function') {
            window.MathJax.typesetPromise();
        }
    };
    
    return (
        <MathJaxContext.Provider value={{ typeset }}>
            {children}
        </MathJaxContext.Provider>
    );
}

export const MathJax: React.FC<{ content: string }> = ({ content }) => {
    const { typeset } = useMathJax();
    const contentRef = React.useRef<HTMLDivElement>(null);
  
    useEffect(() => {
        if (contentRef.current) {
            contentRef.current.innerHTML = content;
        }
      typeset();
    }, [content, typeset]);
  
    return <div ref={contentRef} />;
  };

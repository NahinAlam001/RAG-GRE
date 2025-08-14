
'use client';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

declare global {
    interface Window {
      MathJax: {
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
        const script = document.createElement('script');
        script.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js";
        script.async = true;
        script.onload = () => {
            window.MathJax = {
                // @ts-ignore
                tex: {
                    inlineMath: [['$', '$'], ['\\(', '\\)']],
                    displayMath: [['$$', '$$'], ['\\[', '\\]']],
                    processEscapes: true,
                },
                // @ts-ignore
                svg: {
                    fontCache: 'global'
                }
            };
            setIsMathJaxReady(true);
        };
        document.head.appendChild(script);

        return () => {
            document.head.removeChild(script);
        };
    }, []);

    const typeset = () => {
        if (isMathJaxReady && window.MathJax) {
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

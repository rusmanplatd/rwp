import React, { lazy, Suspense, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import MermaidRenderer from "./MermaidRenderer";

// Lazy load CodeBlock only
const CodeBlock = lazy(() => import("./CodeBlock"));

// Loading fallback for code blocks
const CodeBlockFallback = () => (
  <div className="bg-gray-100 dark:bg-gray-800 rounded p-4 animate-pulse h-24"></div>
);

interface MarkdownRendererProps {
  content: string;
}

// Define an interface for the node structure we expect
interface MarkdownNode {
  type: string;
  tagName?: string;
  children?: MarkdownNode[];
  properties?: {
    checked?: boolean;
  };
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // Memoize the rendered markdown to prevent unnecessary re-renders
  const memoizedContent = useMemo(() => content, [content]);

  return (
    <div className="prose dark:prose-invert prose-blue max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize]}
        components={{
          h1: (props) => (
            <h1 className="text-3xl font-bold mt-8 mb-4" {...props} />
          ),
          h2: (props) => (
            <h2 className="text-2xl font-bold mt-6 mb-3" {...props} />
          ),
          h3: (props) => (
            <h3 className="text-xl font-semibold mt-5 mb-2" {...props} />
          ),
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          p: ({ node, children, ...props }: { node?: { children?: MarkdownNode[] }, children?: React.ReactNode } & React.HTMLAttributes<HTMLParagraphElement>) => {
            // Check if this paragraph contains a table as a direct child
            const hasTableChild = node?.children?.some(
              (child: MarkdownNode) => child.type === 'element' && child.tagName === 'table'
            );
            
            // If it has a table child, render just the children without the paragraph wrapper
            if (hasTableChild) {
              return <>{children}</>;
            }
            
            // Otherwise render as normal paragraph
            return <p className="my-4 leading-relaxed" {...props}>{children}</p>;
          },
          ul: (props) => (
            <ul className="list-disc pl-6 my-4" {...props} />
          ),
          ol: (props) => (
            <ol className="list-decimal pl-6 my-4" {...props} />
          ),
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          li: ({ node, children, ...props }: { node?: MarkdownNode, children?: React.ReactNode } & React.LiHTMLAttributes<HTMLLIElement>) => {
            // Handle task list items (checkboxes)
            if (node?.children?.[0]?.type === 'element' && 
                node.children[0].tagName === 'input' && 
                node.children[0].properties?.checked !== undefined) {
              
              const isChecked = node.children[0].properties.checked;
              
              return (
                <li className="flex items-start gap-2 mb-1" {...props}>
                  <input 
                    type="checkbox" 
                    checked={isChecked} 
                    readOnly 
                    className="mt-1.5 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
                  />
                  <span className={isChecked ? "line-through opacity-70" : ""}>{children}</span>
                </li>
              );
            }
            
            return <li className="mb-1" {...props}>{children}</li>;
          },
          a: (props) => (
            <a 
              className="text-blue-600 dark:text-blue-400 hover:underline" 
              target="_blank"
              rel="noopener noreferrer"
              {...props} 
            />
          ),
          blockquote: (props) => (
            <blockquote 
              className="border-l-4 border-gray-300 dark:border-gray-700 pl-4 italic my-4 text-gray-600 dark:text-gray-300" 
              {...props} 
            />
          ),
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          code: ({ inline, className, children, ...props }: any) => {
            // If it's an inline code block
            if (inline) {
              return (
                <code className="bg-gray-100 dark:bg-gray-800 rounded px-1 py-0.5 text-sm" {...props}>
                  {children}
                </code>
              );
            }
            
            // Check if it's a mermaid diagram
            if (className === "language-mermaid") {
              return <MermaidRenderer chart={String(children).trim()} />;
            }
            
            // Extract language from className (format: "language-javascript")
            const match = /language-(\w+)/.exec(className || '');
            const language = match ? match[1] : '';
            
            return (
              <Suspense fallback={<CodeBlockFallback />}>
                <CodeBlock 
                  language={language || 'text'} 
                  value={String(children).replace(/\n$/, '')} 
                  showLineNumbers={true}
                />
              </Suspense>
            );
          },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          pre: ({ children }: any) => <>{children}</>,
          img: (props) => (
            <img className="max-w-full h-auto rounded-lg my-6" {...props} alt={props.alt || "Image"} loading="lazy" />
          ),
          hr: (props) => (
            <hr className="my-8 border-gray-200 dark:border-gray-700" {...props} />
          ),
          table: (props) => (
            <div className="overflow-x-auto my-6">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg" {...props} />
            </div>
          ),
          th: (props) => (
            <th className="px-4 py-2 bg-gray-100 dark:bg-gray-800 font-semibold text-left" {...props} />
          ),
          td: (props) => (
            <td className="px-4 py-2 border-t border-gray-200 dark:border-gray-700" {...props} />
          ),
          thead: (props) => (
            <thead className="bg-gray-50 dark:bg-gray-800" {...props} />
          ),
          tbody: (props) => (
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700" {...props} />
          ),
        }}
      >
        {memoizedContent}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer; 
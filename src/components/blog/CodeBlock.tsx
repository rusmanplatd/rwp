import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "../ThemeProvider";
import { Check, Copy, Download } from "lucide-react";
import { Button } from "../ui/button";

interface CodeBlockProps {
  language: string;
  value: string;
  showLineNumbers?: boolean;
  filename?: string;
}

// Map of language aliases to their proper names
const languageMap: Record<string, string> = {
  js: "javascript",
  jsx: "javascript",
  ts: "typescript",
  tsx: "typescript",
  py: "python",
  rb: "ruby",
  rs: "rust",
  go: "go",
  sh: "bash",
  bash: "bash",
  shell: "bash",
  yml: "yaml",
  yaml: "yaml",
  json: "json",
  html: "html",
  css: "css",
  md: "markdown",
  sql: "sql",
};

const CodeBlock: React.FC<CodeBlockProps> = ({
  language,
  value,
  showLineNumbers = true,
  filename,
}) => {
  const { t } = useTranslation(['blog']);
  const [copied, setCopied] = useState(false);
  const { theme } = useTheme();
  const [isDark, setIsDark] = useState(false);
  
  // Update dark mode state when theme changes
  useEffect(() => {
    const darkMode = 
      theme === "dark" || 
      (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setIsDark(darkMode);
  }, [theme]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleDownload = () => {
    const blob = new Blob([value], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || `code.${language || 'txt'}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Normalize language name using our map
  const normalizedLanguage = languageMap[language.toLowerCase()] || language || "text";
  
  // Get a display name for the language
  const displayLanguage = normalizedLanguage.charAt(0).toUpperCase() + normalizedLanguage.slice(1);

  return (
    <div className="relative group rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 my-6">
      <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 flex items-center justify-between">
        <div className="text-xs font-mono text-gray-500 dark:text-gray-400 flex items-center gap-2">
          {filename && (
            <>
              <span className="font-medium">{filename}</span>
              <span className="text-gray-400 dark:text-gray-600">|</span>
            </>
          )}
          <span>{displayLanguage}</span>
        </div>
        <div className="flex gap-2">
          {filename && (
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
              onClick={handleDownload}
              title={t('downloadCode')}
            >
              <Download className="h-3.5 w-3.5" />
              <span className="sr-only">{t('downloadCode')}</span>
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            onClick={handleCopy}
            title={t('copyCode')}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-green-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span className="sr-only">{t('copyCode')}</span>
          </Button>
        </div>
      </div>
      <SyntaxHighlighter
        language={normalizedLanguage}
        style={isDark ? oneDark : oneLight}
        showLineNumbers={showLineNumbers}
        wrapLines={true}
        lineNumberStyle={{ minWidth: "2.5em", opacity: 0.5 }}
        customStyle={{
          margin: 0,
          borderRadius: 0,
          padding: "1rem",
          fontSize: "0.9rem",
        }}
      >
        {value}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeBlock; 
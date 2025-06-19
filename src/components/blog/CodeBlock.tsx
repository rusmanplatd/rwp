import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "../ThemeProvider";
import { Check, Copy } from "lucide-react";
import { Button } from "../ui/button";

interface CodeBlockProps {
  language: string;
  value: string;
  showLineNumbers?: boolean;
}

const CodeBlock: React.FC<CodeBlockProps> = ({
  language,
  value,
  showLineNumbers = true,
}) => {
  const { t } = useTranslation(['blog']);
  const [copied, setCopied] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Convert "jsx" to "javascript" as react-syntax-highlighter expects
  const normalizedLanguage = language === "jsx" ? "javascript" : language;

  return (
    <div className="relative group">
      <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-background/80 backdrop-blur-sm"
          onClick={handleCopy}
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-500" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          <span className="sr-only">{t('copyCode')}</span>
        </Button>
      </div>
      <div className="absolute left-4 top-2 text-xs font-mono text-gray-500 dark:text-gray-400 uppercase">
        {language}
      </div>
      <SyntaxHighlighter
        language={normalizedLanguage}
        style={isDark ? oneDark : oneLight}
        showLineNumbers={showLineNumbers}
        wrapLines={true}
        lineNumberStyle={{ minWidth: "2.5em", opacity: 0.5 }}
        customStyle={{
          margin: 0,
          borderRadius: "0.5rem",
          padding: "2.5rem 1rem 1rem 1rem",
          fontSize: "0.9rem",
        }}
      >
        {value}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeBlock; 
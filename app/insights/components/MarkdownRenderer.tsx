'use client';

interface MarkdownRendererProps {
    content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
    // Simple markdown parsing for demonstration
    // In production, use a library like react-markdown or marked

    const renderContent = () => {
        const lines = content.split('\n');
        const elements: JSX.Element[] = [];
        let codeBlock = '';
        let inCodeBlock = false;

        lines.forEach((line, index) => {
            // Code blocks
            if (line.startsWith('```')) {
                if (inCodeBlock) {
                    // End code block
                    elements.push(
                        <pre key={index} className="bg-gray-900 rounded-xl p-6 overflow-x-auto my-6 border border-gray-800">
                            <code className="text-neon-cyan text-sm font-mono">{codeBlock}</code>
                        </pre>
                    );
                    codeBlock = '';
                    inCodeBlock = false;
                } else {
                    // Start code block
                    inCodeBlock = true;
                }
                return;
            }

            if (inCodeBlock) {
                codeBlock += line + '\n';
                return;
            }

            // Headings
            if (line.startsWith('# ')) {
                elements.push(
                    <h1 key={index} className="text-4xl font-bold mt-8 mb-4 bg-gradient-to-r from-neon-cyan to-white bg-clip-text text-transparent">
                        {line.substring(2)}
                    </h1>
                );
            } else if (line.startsWith('## ')) {
                elements.push(
                    <h2 key={index} className="text-3xl font-bold mt-8 mb-4 text-white border-l-4 border-neon-cyan pl-4">
                        {line.substring(3)}
                    </h2>
                );
            } else if (line.startsWith('### ')) {
                elements.push(
                    <h3 key={index} className="text-2xl font-bold mt-6 mb-3 text-white">
                        {line.substring(4)}
                    </h3>
                );
            }
            // Lists
            else if (line.startsWith('- ') || line.startsWith('* ')) {
                elements.push(
                    <li key={index} className="text-gray-300 ml-6 mb-2 list-disc">
                        {line.substring(2)}
                    </li>
                );
            }
            // Bold
            else if (line.includes('**')) {
                const parts = line.split('**');
                elements.push(
                    <p key={index} className="text-gray-300 mb-4 leading-relaxed">
                        {parts.map((part, i) => (
                            i % 2 === 1 ? <strong key={i} className="text-white font-semibold">{part}</strong> : part
                        ))}
                    </p>
                );
            }
            // Empty lines
            else if (line.trim() === '') {
                elements.push(<div key={index} className="h-4" />);
            }
            // Regular paragraphs
            else {
                elements.push(
                    <p key={index} className="text-gray-300 mb-4 leading-relaxed text-lg">
                        {line}
                    </p>
                );
            }
        });

        return elements;
    };

    return (
        <div className="prose prose-invert prose-lg max-w-none">
            {renderContent()}
        </div>
    );
}

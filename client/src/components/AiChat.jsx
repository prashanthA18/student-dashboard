import { useState, useRef, useEffect } from 'react';

export default function AiChat({ api }) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: "Hey! 👋 I'm Doraemon, your project management assistant. I can see your board in real-time!\n\nTry asking me:\n- 📊 \"Analyze my board\"\n- 💡 \"Suggest new tasks\"\n- 🔥 \"What should I prioritize?\"\n- 📝 \"Help me write a task description for...\"\n\nWhat can I help you with?",
        },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [suggestions, setSuggestions] = useState(null);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    async function handleSend(e) {
        e?.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setLoading(true);
        setSuggestions(null);

        try {
            // Build conversation history (skip the initial greeting)
            const history = messages.slice(1).map(m => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                content: m.content,
            }));

            const res = await api.aiChat(userMessage, history);
            setMessages(prev => [...prev, { role: 'assistant', content: res.response }]);
        } catch (err) {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: '❌ Sorry, I encountered an error. Please try again.',
            }]);
        }
        setLoading(false);
    }

    async function handleSuggestTasks() {
        setLoading(true);
        setSuggestions(null);
        setMessages(prev => [...prev, { role: 'user', content: '💡 Suggest new tasks for my board' }]);

        try {
            const res = await api.aiSuggestTasks();
            const suggestionsText = res.suggestions.map((s, i) =>
                `**${i + 1}. ${s.title}**\n${s.description}\n_Priority: ${s.priority} | ${s.tags.join(', ')}_\n💬 ${s.reasoning}`
            ).join('\n\n');

            setMessages(prev => [...prev, {
                role: 'assistant',
                content: `Here are 3 suggested tasks for your board:\n\n${suggestionsText}\n\nWould you like me to add any of these to your board?`,
            }]);
            setSuggestions(res.suggestions);
        } catch (err) {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: '❌ Sorry, I couldn\'t generate suggestions right now.',
            }]);
        }
        setLoading(false);
    }

    async function handleAddSuggestion(suggestion) {
        try {
            await api.createTask({
                columnId: suggestion.columnId || 'col2',
                title: suggestion.title,
                description: suggestion.description,
                priority: suggestion.priority,
                tags: suggestion.tags,
                assignee: 'u1',
            });
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: `✅ Added **"${suggestion.title}"** to your board!`,
            }]);
            setSuggestions(prev => prev.filter(s => s.title !== suggestion.title));
        } catch (err) {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: '❌ Failed to add task. Please try again.',
            }]);
        }
    }

    function handleQuickAction(text) {
        setInput(text);
        setTimeout(() => {
            const fakeEvent = { preventDefault: () => { } };
            setInput('');
            setMessages(prev => [...prev, { role: 'user', content: text }]);
            setLoading(true);
            setSuggestions(null);

            const history = messages.slice(1).map(m => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                content: m.content,
            }));

            api.aiChat(text, history).then(res => {
                setMessages(prev => [...prev, { role: 'assistant', content: res.response }]);
                setLoading(false);
            }).catch(() => {
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: '❌ Sorry, I encountered an error.',
                }]);
                setLoading(false);
            });
        }, 100);
    }

    function renderMarkdown(text) {
        // Simple markdown rendering
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/_(.*?)_/g, '<em>$1</em>')
            .replace(/\n/g, '<br/>');
    }

    return (
        <>
            {/* Floating AI Button */}
            <button
                className={`ai-fab ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                title="FocusGrid AI Assistant"
            >
                {isOpen ? '✕' : '🤖'}
            </button>

            {/* Chat Panel */}
            <div className={`ai-chat-panel ${isOpen ? 'open' : ''}`}>
                <div className="ai-chat-header">
                    <div className="ai-chat-header-left">
                        <div className="ai-chat-avatar">🤖</div>
                        <div>
                            <h3>FocusGrid AI</h3>
                            <span className="ai-status">
                                <span className="ai-status-dot"></span>
                                Powered by Gemini
                            </span>
                        </div>
                    </div>
                    <button className="ai-chat-close" onClick={() => setIsOpen(false)}>✕</button>
                </div>

                {/* Quick Actions */}
                <div className="ai-quick-actions">
                    <button onClick={() => handleQuickAction('Analyze my board and identify bottlenecks')}>📊 Analyze Board</button>
                    <button onClick={() => handleQuickAction('What should I prioritize today?')}>🔥 Prioritize</button>
                    <button onClick={handleSuggestTasks}>💡 Suggest Tasks</button>
                    <button onClick={() => handleQuickAction('Give me a sprint summary')}>📋 Sprint Summary</button>
                </div>

                {/* Messages */}
                <div className="ai-chat-messages">
                    {messages.map((msg, i) => (
                        <div key={i} className={`ai-message ${msg.role}`}>
                            {msg.role === 'assistant' && <div className="ai-message-avatar">🤖</div>}
                            <div
                                className="ai-message-content"
                                dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
                            />
                        </div>
                    ))}

                    {/* Suggestion Action Buttons */}
                    {suggestions && suggestions.length > 0 && (
                        <div className="ai-suggestions">
                            {suggestions.map((s, i) => (
                                <button
                                    key={i}
                                    className="ai-suggestion-add"
                                    onClick={() => handleAddSuggestion(s)}
                                >
                                    ✚ Add "{s.title}"
                                </button>
                            ))}
                        </div>
                    )}

                    {loading && (
                        <div className="ai-message assistant">
                            <div className="ai-message-avatar">🤖</div>
                            <div className="ai-message-content">
                                <div className="ai-typing">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form className="ai-chat-input" onSubmit={handleSend}>
                    <input
                        ref={inputRef}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        placeholder="Ask FocusGrid AI anything..."
                        disabled={loading}
                    />
                    <button type="submit" disabled={loading || !input.trim()}>
                        ➤
                    </button>
                </form>
            </div>
        </>
    );
}

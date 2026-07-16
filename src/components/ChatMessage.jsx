export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] space-y-2 rounded-[1.75rem] px-5 py-4 text-sm leading-7 whitespace-pre-wrap break-words shadow-sm ${
          isUser
            ? 'bg-sky-500/95 text-white'
            : 'bg-slate-800/95 text-slate-100 ring-1 ring-white/10'
        }`}
      >
        <div className="text-[11px] uppercase tracking-[0.3em] text-slate-400">
          {isUser ? 'You' : 'Assistant'}
        </div>
        <p>{message.content}</p>
      </div>
    </div>
  );
}

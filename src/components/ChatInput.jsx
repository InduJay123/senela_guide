export default function ChatInput({ value, onChange, onSubmit, onSend, loading }) {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/85 px-4 py-3 shadow-inner shadow-slate-950/30">
        <textarea
          value={value}
          onChange={onChange}
          rows={2}
          placeholder="Type your message..."
          className="min-h-[90px] w-full resize-none bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-transparent focus:ring-0"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onSend}
          disabled={loading || !value.trim()}
          className="inline-flex h-12 items-center justify-center rounded-3xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Sending…' : 'Send'}
        </button>
      </div>
    </form>
  );
}

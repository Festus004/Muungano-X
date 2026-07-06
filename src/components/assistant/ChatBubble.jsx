import { motion } from 'framer-motion';
import { Copy, Heart, RefreshCw, Share2 } from 'lucide-react';

function markdownToHtml(text) {
  const escaped = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');

  const lines = escaped.split('\n');
  const items = lines.map((line) => {
    if (line.startsWith('- ')) {
      return `<li>${line.slice(2)}</li>`;
    }
    return `<p>${line}</p>`;
  });

  const hasList = lines.some((line) => line.startsWith('- '));
  if (hasList) {
    const listItems = items.filter((item) => item.startsWith('<li>')).join('');
    const paragraphs = items.filter((item) => !item.startsWith('<li>')).join('');
    return `${paragraphs}<ul class="list-disc space-y-2 pl-5">${listItems}</ul>`;
  }

  return items.join('');
}

function ChatBubble({ message, onCopy, onLike, onShare, onRegenerate }) {
  const isAssistant = message.role === 'assistant';
  const bubbleClass = isAssistant
    ? 'bg-slate-950/80 border border-white/10 text-slate-100 shadow-[0_15px_50px_rgba(15,23,42,0.18)]'
    : 'bg-slate-100 text-slate-900';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`group relative mx-0 flex flex-col gap-3 rounded-[28px] p-5 ${bubbleClass}`}
    >
      <div className="flex items-start gap-3">
        <div className={`mt-1 h-9 w-9 flex-shrink-0 rounded-2xl ${isAssistant ? 'bg-gradient-to-br from-primary to-secondary text-white' : 'bg-slate-300 text-slate-800'} grid place-items-center`}>
          {isAssistant ? 'AI' : 'YOU'}
        </div>
        <div className="prose prose-sm max-w-full text-slate-100 leading-7" dangerouslySetInnerHTML={{ __html: markdownToHtml(message.text) }} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-400">
        <span>{message.timestamp}</span>
        {isAssistant && !message.loading ? (
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => onCopy(message)} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-slate-300 transition hover:bg-white/15">
              <Copy className="h-3.5 w-3.5" /> Copy
            </button>
            <button type="button" onClick={() => onLike(message)} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-slate-300 transition hover:bg-white/15">
              <Heart className="h-3.5 w-3.5" /> Like
            </button>
            <button type="button" onClick={() => onShare(message)} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-slate-300 transition hover:bg-white/15">
              <Share2 className="h-3.5 w-3.5" /> Share
            </button>
            <button type="button" onClick={() => onRegenerate(message)} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-slate-300 transition hover:bg-white/15">
              <RefreshCw className="h-3.5 w-3.5" /> Regenerate
            </button>
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}

export default ChatBubble;

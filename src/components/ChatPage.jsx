import { useEffect, useRef, useState } from 'react';
import ChatInput from './ChatInput.jsx';
import ChatMessage from './ChatMessage.jsx';

const WEBHOOK_URL = '/api/chat';

const quickActions = [
  {
    label: 'Leadership Coaching',
    prompt:
      'I am interested in leadership coaching. Can you explain how Senela may be able to support me?',
  },
  {
    label: 'Executive Coaching',
    prompt:
      'Can you tell me about Senela’s approach to executive coaching?',
  },
  {
    label: 'Keynote Speaking',
    prompt:
      'I would like to invite Senela for a keynote speaking engagement.',
  },
  {
    label: 'Corporate Training',
    prompt:
      'I am interested in corporate leadership training for my organisation.',
  },
  {
    label: 'DEI Programmes',
    prompt:
      'Can you tell me about Senela’s work in diversity, equity, and inclusion?',
  },
  {
    label: 'Collaboration',
    prompt:
      'I would like to discuss a possible collaboration with Senela’s team.',
  },
  {
    label: 'About Senela',
    prompt:
      'Can you tell me about Senela Jayasuriya and her professional background?',
  },
  {
    label: 'Contact the Team',
    prompt:
      'I would like to speak with a member of Senela’s team.',
  },
];

function createSessionId() {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return `senela-web-${crypto.randomUUID()}`;
  }

  return `senela-web-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

function getStoredSessionId() {
  const storageKey = 'senela_ai_session_id';

  try {
    const existingSessionId = localStorage.getItem(storageKey);

    if (existingSessionId) {
      return existingSessionId;
    }

    const newSessionId = createSessionId();
    localStorage.setItem(storageKey, newSessionId);

    return newSessionId;
  } catch {
    return createSessionId();
  }
}

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      id: 'assistant-welcome',
      role: 'assistant',
      content:
        "Hello, I’m Senela’s AI Guide. I can share guidance grounded in Senela Jayasuriya’s public leadership, innovation, DEI, and heart-centered coaching methodology. I can also help you contact her team regarding coaching, speaking, training, or collaboration. How may I support you today?",
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [sessionId] = useState(getStoredSessionId);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });
  }, [messages, loading]);

  const sendMessage = async (message) => {
    const trimmedMessage = String(message || '').trim();

    if (!trimmedMessage || loading) {
      return;
    }

    setError('');

    const timestamp = Date.now();

    const userMessage = {
      id: `user-${timestamp}`,
      role: 'user',
      content: trimmedMessage,
    };

    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
    ]);

    setInputValue('');
    setLoading(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          message: trimmedMessage,
          session_id: sessionId,
        }),
      });

      const responseText = await response.text();

      if (!response.ok) {
        throw new Error(
          `Assistant request failed with status ${response.status}${
            responseText ? `: ${responseText}` : ''
          }`,
        );
      }

      if (!responseText) {
        throw new Error('The assistant returned an empty response.');
      }

      let responseData;

      try {
        responseData = JSON.parse(responseText);
      } catch {
        throw new Error(
          'The assistant returned an invalid response format.',
        );
      }

      const payload = Array.isArray(responseData)
        ? responseData[0]
        : responseData;

      if (!payload || payload.success === false) {
        throw new Error(
          payload?.error ||
            'The assistant could not process your request.',
        );
      }

      if (
        typeof payload.reply !== 'string' ||
        !payload.reply.trim()
      ) {
        throw new Error(
          'The assistant response did not contain a valid reply.',
        );
      }

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: payload.reply.trim(),
        },
      ]);
    } catch (requestError) {
      console.error('Senela AI Guide error:', requestError);

      const errorMessage =
        requestError instanceof Error
          ? requestError.message
          : 'An unexpected error occurred.';

      setError(errorMessage);

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          id: `assistant-error-${Date.now()}`,
          role: 'assistant',
          content:
            'I’m sorry, I could not connect to the assistant at the moment. Please try again shortly.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  const handleQuickAction = (prompt) => {
    sendMessage(prompt);
  };

  return (
    <main
        className="relative min-h-screen overflow-hidden bg-cover bg-center bg-no-repeat text-slate-100"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(8, 10, 22, 0.78),
              rgba(8, 10, 22, 0.90)
            ),
            url('https://images.unsplash.com/photo-1675937338222-b834fce80ba5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDI3OHxDRHd1d1hKQWJFd3x8ZW58MHx8fHx8')
          `,
          backgroundAttachment: 'fixed',
        }}
      >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-amber-300/10 blur-[120px]" />

        <div className="absolute -right-32 top-40 h-[30rem] w-[30rem] rounded-full bg-violet-500/10 blur-[140px]" />

        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-rose-400/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-8 sm:px-6 sm:py-12">
        <header className="mb-8 text-center sm:mb-10">
          <p className="inline-flex rounded-full border border-amber-200/20 bg-amber-300/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
            Senela AI Guide
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-gray-100 sm:text-5xl lg:text-6xl">
            Leadership with purpose
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base text-gray-200">
            Thoughtful guidance grounded in Senela Jayasuriya’s
            leadership, innovation, inclusion, and heart-centered
            coaching methodology.
          </p>
        </header>

        <div className="mx-auto w-full max-w-4xl">
          <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/75 shadow-[0_30px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-200/20 bg-amber-300/10 text-lg font-semibold text-amber-200">
                  S
                </div>

                <div>
                  <p className="font-semibold text-white">
                    Senela AI Guide
                  </p>

                  <p className="mt-0.5 text-xs text-slate-400">
                    AI assistant for guidance and enquiries
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Online
              </span>
            </div>

            <div className="border-b border-white/10 px-5 py-4 sm:px-7">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                Explore
              </p>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    type="button"
                    disabled={loading}
                    onClick={() =>
                      handleQuickAction(action.prompt)
                    }
                    className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-amber-200/25 hover:bg-amber-300/10 hover:text-amber-100 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-[55vh] min-h-[24rem] space-y-4 overflow-y-auto px-5 py-6 sm:px-7">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                />
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.05] px-4 py-3">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-amber-200/70 [animation-delay:-0.3s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-amber-200/70 [animation-delay:-0.15s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-amber-200/70" />
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            <div className="border-t border-white/10 bg-black/20 p-4 sm:p-6">
              <ChatInput
                value={inputValue}
                onChange={(event) =>
                  setInputValue(event.target.value)
                }
                onSubmit={handleSubmit}
                onSend={() => sendMessage(inputValue)}
                loading={loading}
              />

              {error && (
                <p
                  className="mt-3 text-sm text-rose-300"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <p className="mt-3 text-center text-xs leading-5 text-slate-500">
                This is an AI assistant based on Senela’s approved
                professional material. It does not replace a live
                coaching session or professional medical, legal, or
                financial advice.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
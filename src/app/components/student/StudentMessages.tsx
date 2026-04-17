import { useState } from 'react';
import { mockMessages } from '../../data/mockData';
import { Mail, MailOpen, AlertCircle } from 'lucide-react';

export function StudentMessages() {
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread' | 'important'>('all');

  const filteredMessages = mockMessages.filter(msg => {
    if (filter === 'unread') return !msg.read;
    if (filter === 'important') return msg.important;
    return true;
  });

  const selected = selectedMessage ? mockMessages.find(m => m.id === selectedMessage) : null;

  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-blue-900">Mensajes del Tutor</h1>
        </div>

        <div className="mb-6 flex gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-blue-700 text-white'
                : 'bg-white text-blue-700 border border-blue-200 hover:bg-blue-50'
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'unread'
                ? 'bg-blue-700 text-white'
                : 'bg-white text-blue-700 border border-blue-200 hover:bg-blue-50'
            }`}
          >
            No leídos
          </button>
          <button
            onClick={() => setFilter('important')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'important'
                ? 'bg-blue-700 text-white'
                : 'bg-white text-blue-700 border border-blue-200 hover:bg-blue-50'
            }`}
          >
            Importantes
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-blue-100 overflow-hidden shadow-sm">
            <div className="divide-y divide-blue-50">
              {filteredMessages.map(message => (
                <button
                  key={message.id}
                  onClick={() => setSelectedMessage(message.id)}
                  className={`w-full p-4 text-left hover:bg-blue-50/50 transition-colors ${
                    selectedMessage === message.id ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {message.read ? (
                        <MailOpen className="w-5 h-5 text-blue-200" />
                      ) : (
                        <Mail className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className={`text-sm font-medium ${message.read ? 'text-blue-600' : 'text-blue-900'}`}>
                          {message.from} - {message.subject}
                        </p>
                        {message.important && (
                          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-blue-400 line-clamp-2 mt-1">
                        {message.content}
                      </p>
                      <p className="text-xs text-blue-300 mt-1">
                        {new Date(message.date).toLocaleString('es-MX', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {selected && (
            <div className="bg-white rounded-xl border border-blue-100 p-6 shadow-sm">
              <div className="mb-4 pb-4 border-b border-blue-100">
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-lg font-bold text-blue-900">{selected.subject}</h2>
                  {selected.important && (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  )}
                </div>
                <p className="text-sm text-blue-500">De: {selected.from}</p>
                <p className="text-xs text-blue-400 mt-1">
                  {new Date(selected.date).toLocaleString('es-MX', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
              <div className="prose prose-sm max-w-none">
                <p className="text-blue-700 whitespace-pre-wrap">{selected.content}</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
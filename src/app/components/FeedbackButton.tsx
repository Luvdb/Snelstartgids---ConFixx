import { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

export function FeedbackButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setIsOpen(false);
      setSubmitted(false);
      setFeedback('');
    }, 2000);
  };

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-card border border-border rounded-lg shadow-lg z-50">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Feedback
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {submitted ? (
            <div className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p>Bedankt voor uw feedback!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-4">
              <label htmlFor="feedback" className="text-sm text-muted-foreground block mb-2">
                Meld een bug of mis je functionaliteiten? Laat het ons weten!
              </label>
              <textarea
                id="feedback"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full min-h-32 p-3 bg-input-background border border-border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Typ hier uw feedback..."
                required
              />
              <button
                type="submit"
                className="w-full mt-3 bg-primary text-primary-foreground px-4 py-2 rounded hover:opacity-90 transition-opacity flex items-center justify-center gap-2 font-medium"
              >
                <Send className="w-4 h-4" />
                Verstuur
              </button>
            </form>
          )}
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-primary text-primary-foreground px-5 py-3 rounded shadow-lg hover:opacity-90 transition-opacity flex items-center gap-2 z-40 font-medium"
      >
        <MessageSquare className="w-5 h-5" />
        Feedback
      </button>
    </>
  );
}

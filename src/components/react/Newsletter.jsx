import { useState } from 'react';

const STATUS_MESSAGES = {
  success: {
    text: 'You are subscribed.',
    className: 'text-emerald-800',
  },
  offline: {
    text: 'Connect the API to enable subscriptions.',
    className: 'text-stone-600',
  },
  error: {
    text: 'Subscription failed. Please try again.',
    className: 'text-red-700',
  },
};

const normalizeApiUrl = (url = '') => url.trim().replace(/\/+$/, '');

const Newsletter = ({ apiUrl = '' }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const baseApiUrl = normalizeApiUrl(apiUrl);
  const isSubmitting = status === 'loading';
  const statusConfig = STATUS_MESSAGES[status];

  const handleChange = ({ target: { value } }) => {
    if (status !== 'idle') setStatus('idle');
    setEmail(value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('loading');

    if (!baseApiUrl) {
      setStatus('offline');
      return;
    }

    const trimmedEmail = email.trim();

    try {
      const response = await fetch(`${baseApiUrl}/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      if (!response.ok) throw new Error('Subscription failed');

      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className='w-full space-y-2'>
      <form
        onSubmit={handleSubmit}
        className='flex w-full flex-col gap-3 sm:flex-row'
      >
        <label className='sr-only' htmlFor='newsletter-email'>
          Email address
        </label>
        <input
          id='newsletter-email'
          type='email'
          required
          autoComplete='email'
          value={email}
          onChange={handleChange}
          placeholder='you@example.com'
          className='min-w-0 flex-1 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm text-stone-900 outline-none transition focus:border-emerald-700'
        />
        <button
          type='submit'
          disabled={isSubmitting}
          className='rounded-full bg-emerald-800 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60'
        >
          {isSubmitting ? 'Joining…' : 'Subscribe'}
        </button>
      </form>

      {statusConfig && (
        <p className={`px-2 text-xs font-medium ${statusConfig.className}`}>
          {statusConfig.text}
        </p>
      )}
    </div>
  );
};

export default Newsletter;

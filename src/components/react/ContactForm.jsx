import { useState } from 'react';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const FORM_FIELDS = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
  {
    name: 'email',
    label: 'Email address',
    type: 'email',
    autoComplete: 'email',
  },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
];

const STATUS_MESSAGES = {
  success: {
    text: 'Thanks — your message was received.',
    className: 'text-emerald-800',
  },
  offline: {
    text: 'The form UI is ready. Configure PUBLIC_API_URL and run the Express API to enable submission.',
    className: 'text-stone-600',
  },
  error: {
    text: 'Message could not be sent. Please try again.',
    className: 'text-red-700',
  }
};


const INPUT_CLASS =
  'w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20';


const normalizeApiUrl = (url = '') => url.trim().replace(/\/+$/, '');


const ContactForm = ({ apiUrl = '' }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle');

  const baseApiUrl = normalizeApiUrl(apiUrl);
  const isSubmitting = status === 'loading';
  const statusConfig = STATUS_MESSAGES[status];

  const handleChange = ({ target: { name, value } }) => {
    if (status !== 'idle') setStatus('idle');
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('loading');

    if (!baseApiUrl) {
      setStatus('offline');
      return;
    }
    
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    try {
      const response = await fetch(`${baseApiUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Unable to send message');

      setStatus('success');
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className='space-y-5'>
      {FORM_FIELDS.map(({ name, label, type, autoComplete }) => (
        <div key={name}>
          <label
            htmlFor={name}
            className='mb-2 block text-sm font-semibold text-stone-700'
          >
            {label}
          </label>
          <input
            id={name}
            name={name}
            type={type}
            required
            autoComplete={autoComplete}
            value={form[name]}
            onChange={handleChange}
            className={INPUT_CLASS}
          />
        </div>
      ))}

      <div>
        <label
          htmlFor='message'
          className='mb-2 block text-sm font-semibold text-stone-700'
        >
          Message
        </label>
        <textarea
          id='message'
          name='message'
          required
          minLength={10}
          rows={6}
          value={form.message}
          onChange={handleChange}
          className={`${INPUT_CLASS} resize-y`}
        />
      </div>

      <button
        type='submit'
        disabled={isSubmitting}
        className='rounded-full bg-emerald-800 px-7 py-3 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60'
      >
        {isSubmitting ? 'Sending…' : 'Send message'}
      </button>

      {statusConfig && (
        <p className={`text-sm font-medium ${statusConfig.className}`}>
          {statusConfig.text}
        </p>
      )}
    </form>
  );
};

export default ContactForm;

import { useEffect, useState } from 'react';

const normalizeApiUrl = (url = '') => url.trim().replace(/\/+$/, '');

const LikeButton = ({ slug, apiUrl = '' }) => {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);

  const baseApiUrl = normalizeApiUrl(apiUrl);
  const encodedSlug = encodeURIComponent(slug);

  useEffect(() => {
    if (!baseApiUrl || !slug) return;

    const controller = new AbortController();

    const loadLikes = async () => {
      try {
        const response = await fetch(
          `${baseApiUrl}/posts/${encodedSlug}/likes`,
          {
            signal: controller.signal,
          },
        );
        if (!response.ok) return;

        const data = await response.json();
        setLikes(data.likes ?? 0);
      } catch (error) {
        if (error.name !== 'AbortError') {
          // Keep default count on network failure
        }
      }
    };

    loadLikes();

    return () => controller.abort();
  }, [baseApiUrl, encodedSlug, slug]);

  const handleLike = async () => {
    if (busy || liked) return;

    if (!baseApiUrl) {
      setLikes((count) => count + 1);
      setLiked(true);
      return;
    }

    setBusy(true);

    try {
      const response = await fetch(`${baseApiUrl}/posts/${encodedSlug}/like`, {
        method: 'POST',
      });
      if (!response.ok) throw new Error('Like request failed');

      const data = await response.json();
      setLikes(data.likes ?? likes + 1);
      setLiked(true);
    } catch {
      setLikes((count) => count + 1);
      setLiked(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type='button'
      onClick={handleLike}
      disabled={busy || liked}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition disabled:opacity-60 ${
        liked
          ? 'border-emerald-700 bg-emerald-50 text-emerald-800'
          : 'border-stone-300 text-stone-700 hover:border-emerald-700 hover:text-emerald-800'
      }`}
    >
      <span>♥</span>
      <span>{liked ? 'Liked' : 'Like'}</span>
      <span>·</span>
      <span>{likes}</span>
    </button>
  );
};

export default LikeButton;

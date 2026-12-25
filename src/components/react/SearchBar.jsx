import { useMemo, useState } from 'react';

const MAX_RESULTS = 6;

const normalizeBaseUrl = (url = '/') => (url.endsWith('/') ? url : `${url}/`);

const getSearchableText = ({
  title = '',
  description = '',
  tags = [],
  category = '',
}) => [title, description, category, ...tags].join(' ').toLowerCase();


/**
 * @typedef {{
 *   slug: string;
 *   title?: string;
 *   description?: string;
 *   category?: string;
 *   tags?: string[];
 * }} SearchPost
 *
 * @param {{ posts?: SearchPost[], baseUrl?: string }} props
 */


// Search is a small React island; the page content itself stays static HTML.
const SearchBar = ({ posts = [], baseUrl = '/' }) => {
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  const normalizedBase = normalizeBaseUrl(baseUrl);

  const results = useMemo(() => {
    const term = trimmedQuery.toLowerCase();
    if (!term) return [];

    return posts
      .filter((post) => getSearchableText(post).includes(term))
      .slice(0, MAX_RESULTS);
  }, [posts, trimmedQuery]);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && query) {
      setQuery('');
    }
  };

  return (
    <section className='w-full'>
      <label htmlFor='article-search' className='sr-only'>
        Search articles by topic or keyword
      </label>

      <div className='flex items-center gap-3 rounded-full border border-stone-300 bg-white px-5 py-3 shadow-sm transition focus-within:border-stone-400'>
        <span className='text-stone-400'>⌕</span>

        <input
          id='article-search'
          type='search'
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='Search Astro, React, JavaScript...'
          autoComplete='off'
          className='min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-stone-400'
        />

        {query && (
          <button
            type='button'
            onClick={() => setQuery('')}
            className='text-xs font-semibold text-emerald-800 hover:underline'
          >
            Clear
          </button>
        )}
      </div>

      {trimmedQuery && (
        <div className='mt-3 rounded-2xl border border-stone-200 bg-white p-3 shadow-lg'>
          {results.length > 0 ? (
            <ul className='divide-y divide-stone-100'>
              {results.map(({ slug, title, category, tags = [] }) => (
                <li key={slug}>
                  <a
                    className='block rounded-lg px-3 py-3 transition hover:bg-stone-50'
                    href={`${normalizedBase}blog/${slug}/`}
                  >
                    <span className='block text-sm font-bold text-stone-900'>
                      {title}
                    </span>
                    <span className='mt-1 block text-xs text-stone-500'>
                      {[category, ...tags].filter(Boolean).join(' · ')}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className='px-3 py-4 text-sm text-stone-500'>
              No matching articles for &ldquo;{trimmedQuery}&rdquo;. Try another
              keyword.
            </p>
          )}
        </div>
      )}
    </section>
  );
};

  export default SearchBar;

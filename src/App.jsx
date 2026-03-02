import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDebounce } from 'use-debounce';
import { useTranslation } from 'react-i18next';

import { fetchArticles } from './api';
import { useFavorites } from './hooks/useFavorites';
import ArticleCard from './components/ArticleCard';
import TrendChart from './components/TrendChart';

function App() {
  const { t, i18n } = useTranslation();
  
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch] = useDebounce(searchInput, 500); 
  const [page, setPage] = useState(1);
  
  const [activeTab, setActiveTab] = useState('all'); 
  
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest' | 'oldest'
  const [filterJournal, setFilterJournal] = useState('');

  
  const { favorites, toggleFavorite, isFavorite, updateNote } = useFavorites();

  
  const articlesWithNotes = favorites.filter(article => article.userNote && article.userNote.trim() !== '');

  
  useEffect(() => { 
    setPage(1); 
  }, [debouncedSearch]);

  
  const { data, isLoading } = useQuery({
    queryKey: ['articles', debouncedSearch, page],
    queryFn: () => fetchArticles(debouncedSearch, page),
    keepPreviousData: true,
  });

  
  const changeLanguage = (lng) => { 
    i18n.changeLanguage(lng); 
  };

 
  const processedArticles = React.useMemo(() => {
    if (!data?.results) return [];
    
    
    let result = [...data.results];

    
    if (filterJournal) {
      result = result.filter(article => 
        article.journal && article.journal.toLowerCase().includes(filterJournal.toLowerCase())
      );
    }

    
    result.sort((a, b) => {
      const yearA = a.publication_year || 0;
      const yearB = b.publication_year || 0;
      return sortOrder === 'newest' ? yearB - yearA : yearA - yearB;
    });

    return result;
  }, [data?.results, sortOrder, filterJournal]);

  return (
    <div style={{ backgroundColor: '#FAFAFA', minHeight: '100vh', padding: '60px 20px', color: '#1A1C18', fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        
        {}
        <header style={{ borderBottom: '2px solid #1A1C18', paddingBottom: '20px', marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <h1 style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: '36px', fontWeight: '400', letterSpacing: '-0.5px' }}>
            {t('title')}
          </h1>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span onClick={() => changeLanguage('en')} style={langStyle}>EN</span>
            <span onClick={() => changeLanguage('de')} style={langStyle}>DE</span>
            <span onClick={() => changeLanguage('ru')} style={langStyle}>RU</span>
          </div>
        </header>
        
        {}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '35px' }}>
          <button onClick={() => setActiveTab('all')} style={getTabStyle(activeTab === 'all')}>
            {t('allArticles')}
          </button>
          <button onClick={() => setActiveTab('favorites')} style={getTabStyle(activeTab === 'favorites')}>
            {t('favorites')} ({favorites.length})
          </button>
          <button onClick={() => setActiveTab('notes')} style={getTabStyle(activeTab === 'notes')}>
            {t('myNotes')} ({articlesWithNotes.length})
          </button>
        </div>

        {}
        {activeTab === 'all' && (
          <div>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={t('searchPlaceholder')}
              style={{ width: '100%', padding: '16px 0', fontSize: '18px', border: 'none', borderBottom: '1px solid #D1CDC7', backgroundColor: 'transparent', marginBottom: '20px', outline: 'none', fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#1A1C18' }}
            />

            {}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
              <select 
                value={sortOrder} 
                onChange={(e) => setSortOrder(e.target.value)}
                style={{ padding: '8px', border: '1px solid #D1CDC7', backgroundColor: 'transparent', fontFamily: "'Inter', sans-serif" }}
              >
                <option value="newest">{t('newestFirst')}</option>
                <option value="oldest">{t('oldestFirst')}</option>
              </select>

              <input 
                type="text" 
                placeholder={t('filterJournal')} 
                value={filterJournal}
                onChange={(e) => setFilterJournal(e.target.value)}
                style={{ padding: '8px', border: '1px solid #D1CDC7', backgroundColor: 'transparent', flex: 1, fontFamily: "'Inter', sans-serif", outline: 'none' }}
              />
            </div>

            {data?.results && data.results.length > 0 && <TrendChart articles={data.results} />}

            {isLoading && <p style={{ textAlign: 'center', color: '#888', fontStyle: 'italic', fontFamily: "'Playfair Display', serif" }}>{t('loading')}</p>}
            
            {}
            {processedArticles.map((article, index) => (
              <ArticleCard 
                key={article.id} 
                article={article} 
                isFav={isFavorite(article.id)} 
                onToggleFav={toggleFavorite} 
                index={index}
                note={favorites.find(f => f.id === article.id)?.userNote || ''} 
                onUpdateNote={updateNote} 
                t={t} 
              />
            ))}

            {data?.results?.length > 0 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '40px' }}>
                <button disabled={page === 1} onClick={() => setPage(p => p - 1)} style={pageBtnStyle}>←</button>
                <span style={{ alignSelf: 'center', fontFamily: "'Inter', sans-serif", fontSize: '14px' }}>{page}</span>
                <button onClick={() => setPage(p => p + 1)} style={pageBtnStyle}>→</button>
              </div>
            )}
          </div>
        )}

        {}
        {activeTab === 'favorites' && (
          <div>
            {favorites.length === 0 ? (
              <p style={{ fontStyle: 'italic', color: '#888', fontFamily: "'Playfair Display', serif" }}>
                {t('noSavedArticles')}
              </p>
            ) : (
              favorites.map((article, index) => (
                <ArticleCard 
                  key={article.id} 
                  article={article} 
                  isFav={true} 
                  onToggleFav={toggleFavorite} 
                  index={index}
                  note={article.userNote || ''} 
                  onUpdateNote={updateNote} 
                  t={t} 
                />
              ))
            )}
          </div>
        )}

        {}
        {activeTab === 'notes' && (
          <div>
            <div style={{ padding: '20px', backgroundColor: '#fff', borderRadius: '8px' }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', borderBottom: '2px solid #1A1C18', paddingBottom: '10px', marginBottom: '30px', fontWeight: '400' }}>
                {t('myNotes')}
              </h2>

              {articlesWithNotes.length === 0 ? (
                <p style={{ fontStyle: 'italic', color: '#888', fontFamily: "'Playfair Display', serif" }}>
                  {t('noNotesAvailable')}
                </p>
              ) : (
                articlesWithNotes.map((article, index) => (
                  <ArticleCard 
                    key={article.id} 
                    article={article} 
                    isFav={true} 
                    onToggleFav={toggleFavorite} 
                    index={index}
                    note={article.userNote} 
                    onUpdateNote={updateNote} 
                    t={t} 
                  />
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


const langStyle = { 
  fontSize: '13px', 
  cursor: 'pointer', 
  fontFamily: "'Inter', sans-serif", 
  letterSpacing: '1px',
  color: '#5A5A5A',
  transition: 'color 0.3s ease'
};

const getTabStyle = (isActive) => ({
  background: 'none', 
  border: 'none', 
  cursor: 'pointer', 
  padding: '0 0 6px 0',
  fontFamily: "'Inter', sans-serif", 
  fontSize: '13px', 
  textTransform: 'uppercase', 
  letterSpacing: '1.5px',
  borderBottom: isActive ? '1px solid #1A1C18' : '1px solid transparent',
  color: isActive ? '#1A1C18' : '#888',
  transition: 'all 0.3s ease'
});

const pageBtnStyle = { 
  padding: '8px 16px', 
  border: '1px solid #D1CDC7', 
  background: 'transparent', 
  color: '#1A1C18',
  cursor: 'pointer', 
  fontSize: '16px',
  transition: 'border-color 0.3s ease'
};

export default App;
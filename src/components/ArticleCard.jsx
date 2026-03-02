import React, { useState } from 'react';
import { ExternalLink, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';

const ArticleCard = ({ article, isFav, onToggleFav, index, note, onUpdateNote, t }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [localNote, setLocalNote] = useState(note || '');
  
  const [aiSummary, setAiSummary] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  
  const translate = (key) => (t ? t(key) : key);

  const handleSaveNote = () => {
    onUpdateNote(article.id, localNote);
    setIsEditing(false);
  };

  const generateSummary = async () => {
    const textToSummarize = article.abstract || article.title; 
    
    setIsLoadingAi(true);
    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      if (!apiKey || apiKey === 'undefined') throw new Error("Нет ключа Groq");

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'user',
              
              content: `${translate('aiPrompt')} ${textToSummarize}`
            }
          ],
          temperature: 0.5
        })
      });

      const data = await response.json();

      if (data.choices && data.choices.length > 0) {
        setAiSummary(data.choices[0].message.content);
      } else if (data.error) {
        throw new Error(data.error.message);
      }
      
    } catch (error) {
      console.warn("API недоступен. Включаем локальный алгоритм выжимки.", error);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const firstSentence = textToSummarize.split('. ')[0];
      setAiSummary(`${translate('aiSummaryFallbackPrefix')} "${article.title}". ${translate('aiSummaryFallbackContext')} ${firstSentence}...`);
      
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }} 
      animate={{ opacity: 1, y: 0 }}   
      transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }} 
      style={{ 
        borderBottom: '1px solid #D1CDC7', 
        padding: '24px 0', 
        margin: '0', 
        backgroundColor: 'transparent'
      }}
      className="article-card-print"
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3 style={{ 
          margin: '0 0 12px 0', 
          fontSize: '22px', 
          color: '#1A1C18', 
          fontFamily: "'Playfair Display', serif",
          fontWeight: '400',
          lineHeight: '1.3'
        }}>
          {article.title}
        </h3>
        
        <button 
          onClick={() => onToggleFav(article)} 
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: isFav ? '#1A1C18' : '#D1CDC7', transition: 'color 0.3s ease' }}
          title={isFav ? translate('removeFromSaved') : translate('saveToFavorites')}
        >
          <Bookmark fill={isFav ? '#1A1C18' : 'none'} size={24} strokeWidth={1.5} />
        </button>
      </div>

      <div style={{ display: 'flex', gap: '15px', fontSize: '13px', color: '#5A5A5A', marginBottom: '16px', fontFamily: "'Inter', sans-serif", letterSpacing: '0.5px' }}>
        <span>{article.publication_year || translate('unknownYear')}</span>
        <span>•</span>
        <span style={{ fontStyle: 'italic' }}>{article.journal || translate('unknownJournal')}</span>
      </div>

      <p style={{ margin: '0 0 20px 0', fontSize: '15px', lineHeight: '1.6', color: '#333', fontFamily: "'Inter', sans-serif" }}>
        {article.author_display ? article.author_display.join(', ') : translate('authorsNotSpecified')}
      </p>

      <div style={{ marginTop: '15px', marginBottom: '25px' }}>
        {!aiSummary && !isLoadingAi && (
          <button 
            onClick={generateSummary}
            style={{ padding: '8px 16px', backgroundColor: '#F4F2EF', color: '#1A1C18', border: '1px solid #D1CDC7', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: "'Inter', sans-serif", transition: 'all 0.3s ease' }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#EAE7E1'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#F4F2EF'}
          >
            ✨ {translate('makeTLDR')}
          </button>
        )}
        
        {isLoadingAi && (
          <span style={{ fontSize: '13px', color: '#888', fontStyle: 'italic', fontFamily: "'Inter', sans-serif" }}>
            ✨ {translate('analyzingArticle')}
          </span>
        )}

        {aiSummary && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            style={{ padding: '16px', backgroundColor: '#F4F2EF', borderLeft: '3px solid #1A1C18', fontSize: '14px', fontFamily: "'Inter', sans-serif", lineHeight: '1.6', color: '#1A1C18', borderRadius: '0 4px 4px 0' }}
          >
            <strong style={{ fontFamily: "'Playfair Display', serif", fontSize: '15px', fontWeight: 'bold' }}>{translate('aiResult')}: </strong> <br/>
            {aiSummary}
          </motion.div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
        {article.id && (
          <a 
            href={`https://pubmed.ncbi.nlm.nih.gov/${article.id}/`} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#1A1C18', textDecoration: 'none', fontSize: '13px', fontFamily: "'Inter', sans-serif", textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid #1A1C18', paddingBottom: '2px' }}
          >
            {translate('readOriginal')} <ExternalLink size={14} />
          </a>
        )}
      </div>

      <AnimatePresence>
        {isFav && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ marginTop: '25px', overflow: 'hidden' }}
          >
            {isEditing ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <textarea 
                  value={localNote} 
                  onChange={(e) => setLocalNote(e.target.value)}
                  placeholder={translate('writeNotePlaceholder')}
                  style={{ width: '100%', minHeight: '120px', padding: '15px', border: '1px solid #D1CDC7', borderRadius: '4px', backgroundColor: '#FAFAFA', fontFamily: "'Inter', sans-serif", fontSize: '14px', lineHeight: '1.5', resize: 'vertical', outline: 'none' }}
                />
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={handleSaveNote} style={btnStyleMinimal}>{translate('save')}</button>
                  <button onClick={() => setIsEditing(false)} style={{ ...btnStyleMinimalText, color: '#888', textDecoration: 'none' }}>{translate('cancel')}</button>
                </div>
              </div>
            ) : (
              <div style={{ backgroundColor: '#F4F2EF', padding: '20px', borderLeft: '2px solid #1A1C18' }}>
                {localNote ? (
                  <div className="markdown-content" style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#333', lineHeight: '1.6' }}>
                    <ReactMarkdown>{localNote}</ReactMarkdown>
                  </div>
                ) : (
                  <p style={{ margin: '0 0 10px 0', fontSize: '14px', fontFamily: "'Inter', sans-serif", color: '#888', fontStyle: 'italic' }}>
                    {translate('noNotesYet')}
                  </p>
                )}
                <button onClick={() => setIsEditing(true)} style={btnStyleMinimalText}>{translate('editNote')}</button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const btnStyleMinimal = { padding: '8px 16px', background: '#1A1C18', color: '#fff', border: 'none', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', alignSelf: 'flex-start' };
const btnStyleMinimalText = { padding: '0', background: 'none', color: '#1A1C18', border: 'none', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', textDecoration: 'underline' };

export default ArticleCard;
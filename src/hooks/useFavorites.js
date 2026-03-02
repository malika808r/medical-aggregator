import { useState, useEffect } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('medical_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('medical_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (article) => {
    setFavorites((prev) => {
      const isFav = prev.find((item) => item.id === article.id);
      if (isFav) {
        return prev.filter((item) => item.id !== article.id);
      } else {
        return [...prev, { ...article, userNote: '' }]; 
      }
    });
  };

  const updateNote = (articleId, newNote) => {
    setFavorites((prev) => prev.map(item => 
      item.id === articleId ? { ...item, userNote: newNote } : item
    ));
  };

  const isFavorite = (articleId) => favorites.some((item) => item.id === articleId);

  return { favorites, toggleFavorite, isFavorite, updateNote };
};
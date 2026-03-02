import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    ru: {
      translation: {
        // App.jsx
        title: "🔬 Медицинский поисковик",
        searchPlaceholder: "Например: CRISPR, oncology...",
        allArticles: "Все статьи",
        favorites: "Мои сохраненные",
        myNotes: "Мои конспекты",
        loading: "Ищем данные...",
        newestFirst: "Сначала новые (год)",
        oldestFirst: "Сначала старые (год)",
        filterJournal: "Фильтр по журналу (напр. Nature)...",
        noSavedArticles: "У вас пока нет сохраненных статей.",
        noNotesAvailable: "У вас пока нет ни одного конспекта. Сохраните статью и добавьте к ней заметку!",
        
        // ArticleCard.jsx
        readOriginal: "Читать оригинал",
        aiSummaryFallbackPrefix: "✨ Выжимка (локально):",
        aiSummaryFallbackContext: "Ключевой контекст:",
        removeFromSaved: "Убрать из сохраненных",
        saveToFavorites: "Сохранить",
        unknownYear: "Год неизвестен",
        unknownJournal: "Неизвестный журнал",
        authorsNotSpecified: "Авторы не указаны",
        makeTLDR: "Сделать TL;DR (Groq AI)",
        analyzingArticle: "Анализируем статью...",
        aiResult: "Результат",
        writeNotePlaceholder: "Напишите свой конспект здесь (поддерживается Markdown)...",
        save: "Сохранить",
        cancel: "Отмена",
        noNotesYet: "Нет заметок. Нажми 'Изменить', чтобы начать конспект.",
        editNote: "Изменить конспект",
        
        // ИНСТРУКЦИЯ ДЛЯ НЕЙРОСЕТИ
        aiPrompt: "Сделай очень краткую выжимку (TL;DR) этой научной статьи на русском языке в одном-двух предложениях:"
      }
    },
    en: {
      translation: {
        // App.jsx
        title: "🔬 Medical Explorer",
        searchPlaceholder: "e.g., CRISPR, oncology...",
        allArticles: "All Articles",
        favorites: "My Favorites",
        myNotes: "My Notes",
        loading: "Fetching data...",
        newestFirst: "Newest first (year)",
        oldestFirst: "Oldest first (year)",
        filterJournal: "Filter by journal (e.g. Nature)...",
        noSavedArticles: "You don't have any saved articles yet.",
        noNotesAvailable: "You don't have any notes yet. Save an article and add a note to it!",
        
        // ArticleCard.jsx
        readOriginal: "Read Original",
        aiSummaryFallbackPrefix: "✨ Summary (local):",
        aiSummaryFallbackContext: "Key context:",
        removeFromSaved: "Remove from saved",
        saveToFavorites: "Save to favorites",
        unknownYear: "Unknown year",
        unknownJournal: "Unknown journal",
        authorsNotSpecified: "Authors not specified",
        makeTLDR: "Generate TL;DR (Groq AI)",
        analyzingArticle: "Analyzing article...",
        aiResult: "Result",
        writeNotePlaceholder: "Write your note here (Markdown supported)...",
        save: "Save",
        cancel: "Cancel",
        noNotesYet: "No notes yet. Click 'Edit note' to start.",
        editNote: "Edit note",
        
        // ИНСТРУКЦИЯ ДЛЯ НЕЙРОСЕТИ
        aiPrompt: "Make a very brief summary (TL;DR) of this scientific article in English in one or two sentences:"
      }
    },
    de: {
      translation: {
        // App.jsx
        title: "🔬 Medizinische Suche",
        searchPlaceholder: "z.B. CRISPR, Onkologie...",
        allArticles: "Alle Artikel",
        favorites: "Meine Favoriten",
        myNotes: "Meine Notizen",
        loading: "Daten werden geladen...",
        newestFirst: "Neueste zuerst (Jahr)",
        oldestFirst: "Älteste zuerst (Jahr)",
        filterJournal: "Nach Journal filtern (z.B. Nature)...",
        noSavedArticles: "Sie haben noch keine gespeicherten Artikel.",
        noNotesAvailable: "Sie haben noch keine Notizen. Speichern Sie einen Artikel und fügen Sie eine Notiz hinzu!",
        
        // ArticleCard.jsx
        readOriginal: "Original lesen",
        aiSummaryFallbackPrefix: "✨ Zusammenfassung (lokal):",
        aiSummaryFallbackContext: "Schlüsselkontext:",
        removeFromSaved: "Aus Favoriten entfernen",
        saveToFavorites: "Speichern",
        unknownYear: "Unbekanntes Jahr",
        unknownJournal: "Unbekanntes Journal",
        authorsNotSpecified: "Autoren nicht angegeben",
        makeTLDR: "TL;DR erstellen (Groq AI)",
        analyzingArticle: "Artikel analysieren...",
        aiResult: "Ergebnis",
        writeNotePlaceholder: "Schreiben Sie hier Ihre Notiz (Markdown unterstützt)...",
        save: "Speichern",
        cancel: "Abbrechen",
        noNotesYet: "Noch keine Notizen. Klicken Sie auf 'Bearbeiten', um zu beginnen.",
        editNote: "Notiz bearbeiten",
        
        // ИНСТРУКЦИЯ ДЛЯ НЕЙРОСЕТИ
        aiPrompt: "Fasse diesen wissenschaftlichen Artikel sehr kurz (TL;DR) auf Deutsch in ein oder zwei Sätzen zusammen:"
      }
    }
  },
  lng: "ru",
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;
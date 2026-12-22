/**
 * Copy My Emoji — Bilingual Translator (FR/EN)
 * Vanilla JS — No dependencies
 */
(function() {
  'use strict';

  const LANG = {
    en: {
      'site-title': 'Emoji Copy Paste \u2014 Copy & Paste 3,700+ Emojis Free Online | Copy My Emoji',
      'site-desc': 'Free emoji copy paste tool. Browse 3,700+ emojis, click to copy instantly. Search emojis by name, category, or keyword. No signup, no ads.',
      'hero-title': 'Copy & Paste Any Emoji Instantly',
      'hero-subtitle': 'Click any emoji to copy it to your clipboard. Search, browse, and discover the perfect emoji.',
      'search-placeholder': 'Search emojis... try "heart", "fire", "dog", "flag"',
      'category-smileys': 'Smileys',
      'category-hearts': 'Hearts',
      'category-animals': 'Animals',
      'category-food': 'Food',
      'category-activities': 'Activities',
      'category-travel': 'Travel',
      'category-objects': 'Objects',
      'category-symbols': 'Symbols',
      'category-flags': 'Flags',
      'copied': 'Copied!',
      'click-to-copy': 'Click to copy',
      'emoji-count': 'Showing {count} emojis',
      'tools-heading': 'Free Online Tools:',
      'tool-pseudo': 'Pseudo Generator',
      'tool-maze': 'Maze Generator',
      'tool-deadline': 'Deadline Calculator',
      'tool-taptempo': 'Tap Tempo',
      'tool-actual-ruler': 'Actual Ruler',
      'tool-font-picker': 'Font Picker',
      'tool-password': 'Password Check',
      'tool-color-palette': 'Color Palette',
      'tool-cover-letter': 'Cover Letter Generator',
      'legal-heading': 'Legal Information',
      'privacy': 'Privacy Policy',
      'legal-notice': 'Legal Notice',
      'terms': 'Terms & Conditions',
      'copyright': '\u00a9 2026 Copy My Emoji',
      '404-title': 'Page Not Found',
      '404-message': 'The page you are looking for does not exist.',
      '404-back': 'Back to Home',
      'blog-link': 'Blog',
      'all': 'All',
      'tool-emoji-keyboard-title': 'Emoji Keyboard',
      'tool-emoji-keyboard-desc': 'Click any emoji to copy it to your clipboard. Browse smileys, hearts, animals, food, and more.',
      'tool-emoji-search-title': 'Emoji Search',
      'tool-emoji-search-desc': 'Search through 3,700+ emojis by name, keyword, or category.',
      'tool-text-to-emoji-title': 'Text to Emoji Converter',
      'tool-text-to-emoji-desc': 'Type any text and get emoji suggestions for keywords. Perfect for social media, bios, and messages.',
      'tt-emoji-preview': 'Emoji Preview',
      'tt-matching-emojis': 'Matching Emojis',
      'tt-type-here': 'Type your text here...',
      'all-categories': 'All Categories',
      'no-results': 'No emojis found. Try a different search term.',
      'kb-smileys': 'Smileys',
      'kb-hearts': 'Hearts',
      'kb-animals': 'Animals',
      'kb-food': 'Food',
      'kb-activities': 'Activities',
      'kb-travel': 'Travel',
      'kb-objects': 'Objects',
      'kb-symbols': 'Symbols',
      'kb-flags': 'Flags',
      'ad': 'Advertisement',
      'blog-heading': 'Emoji Blog',
      'blog-subtitle': 'Guides, tips, and resources to help you master emojis on every device.',
      'article-en-guide-title': 'How to Copy and Paste Emojis \u2014 Complete Guide',
      'article-en-guide-excerpt': 'Learn how to copy and paste emojis on any device \u2014 Windows, Mac, iPhone, Android, and more. Discover native emoji pickers, keyboard shortcuts, and pro tips for social media.',
      'article-en-meanings-title': 'Emoji Meanings \u2014 Complete List of Emoji Meanings and Symbols',
      'article-en-meanings-excerpt': 'Discover what each emoji really means with our complete emoji dictionary. From smileys and hearts to animals and symbols, learn the true meaning behind 50+ popular emojis.',
      'article-fr-guide-title': 'Comment Copier et Coller des Emojis \u2014 Guide Complet',
      'article-fr-guide-excerpt': 'Apprenez \u00e0 copier et coller des emojis sur tous vos appareils. Guide complet pour Windows, Mac, iPhone, Android et outils en ligne.',
      'article-fr-meanings-title': 'Signification des Emojis \u2014 Liste Compl\u00e8te des Significations',
      'article-fr-meanings-excerpt': 'D\u00e9couvrez ce que chaque emoji signifie vraiment. Des smileys aux c\u0153urs en passant par les animaux et les symboles, apprenez la signification de 50+ emojis populaires.',
      'read-more-en': 'Read More \u2192',
      'read-more-fr': 'Lire la suite \u2192',
      'geo_def': '<strong>Emoji Copy Paste</strong> is a free online tool that lets you browse thousands of emojis and copy them with a single click. Search by keyword or category and paste anywhere you like.'
    },
    fr: {
      'site-title': 'Emoji Copier-Coller \u2014 Copiez et Collez 3\u202f700+ Emojis Gratuitement | Copy My Emoji',
      'site-desc': 'Outil gratuit de copier-coller d\u2019emojis. Parcourez 3\u202f700+ emojis, cliquez pour copier instantan\u00e9ment. Recherchez par nom, cat\u00e9gorie ou mot-cl\u00e9. Sans inscription, sans pub.',
      'hero-title': 'Copiez et Collez N\u2019importe Quel Emoji Instantan\u00e9ment',
      'hero-subtitle': 'Cliquez sur un emoji pour le copier dans votre presse-papier. Cherchez, parcourez et trouvez l\u2019emoji parfait.',
      'search-placeholder': 'Rechercher un emoji...',
      'category-smileys': 'Smileys',
      'category-hearts': 'C\u0153urs',
      'category-animals': 'Animaux',
      'category-food': 'Nourriture',
      'category-activities': 'Activit\u00e9s',
      'category-travel': 'Voyages',
      'category-objects': 'Objets',
      'category-symbols': 'Symboles',
      'category-flags': 'Drapeaux',
      'copied': 'Copi\u00e9 !',
      'click-to-copy': 'Cliquez pour copier',
      'emoji-count': '{count} emojis affich\u00e9s',
      'tools-heading': 'Outils gratuits en ligne :',
      'tool-pseudo': 'Pseudo Generator',
      'tool-maze': 'Maze Generator',
      'tool-deadline': 'Deadline Calculator',
      'tool-taptempo': 'Tap Tempo',
      'tool-actual-ruler': 'Actual Ruler',
      'tool-font-picker': 'Font Picker',
      'tool-password': 'Password Check',
      'tool-color-palette': 'Color Palette',
      'tool-cover-letter': 'Cover Letter Generator',
      'legal-heading': 'Informations L\u00e9gales',
      'privacy': 'Confidentialit\u00e9',
      'legal-notice': 'Mentions L\u00e9gales',
      'terms': 'CGU',
      'copyright': '\u00a9 2026 Copy My Emoji',
      '404-title': 'Page Non Trouv\u00e9e',
      '404-message': 'La page que vous cherchez n\u2019existe pas.',
      '404-back': 'Retour \u00e0 l\u2019accueil',
      'blog-link': 'Blog',
      'all': 'Tous',
      'tool-emoji-keyboard-title': 'Clavier Emoji',
      'tool-emoji-keyboard-desc': 'Cliquez sur un emoji pour le copier instantan\u00e9ment. Parcourez smileys, c\u0153urs, animaux, nourriture et plus.',
      'tool-emoji-search-title': 'Recherche Emoji',
      'tool-emoji-search-desc': 'Recherchez parmi 3\u202f700+ emojis par nom, mot-cl\u00e9 ou cat\u00e9gorie.',
      'tool-text-to-emoji-title': 'Convertisseur Texte en Emoji',
      'tool-text-to-emoji-desc': 'Tapez votre texte et obtenez des suggestions d\u2019emojis pour vos mots-cl\u00e9s.',
      'tt-emoji-preview': 'Aper\u00e7u Emoji',
      'tt-matching-emojis': 'Emojis Correspondants',
      'tt-type-here': 'Tapez votre texte ici...',
      'all-categories': 'Toutes les Cat\u00e9gories',
      'no-results': 'Aucun emoji trouv\u00e9. Essayez un autre terme.',
      'kb-smileys': 'Smileys',
      'kb-hearts': 'C\u0153urs',
      'kb-animals': 'Animaux',
      'kb-food': 'Nourriture',
      'kb-activities': 'Activit\u00e9s',
      'kb-travel': 'Voyages',
      'kb-objects': 'Objets',
      'kb-symbols': 'Symboles',
      'kb-flags': 'Drapeaux',
      'ad': 'Publicit\u00e9',
      'blog-heading': 'Blog Emoji',
      'blog-subtitle': 'Guides, astuces et ressources pour ma\u00eetriser les emojis sur tous vos appareils.',
      'article-en-guide-title': 'How to Copy and Paste Emojis \u2014 Complete Guide',
      'article-en-guide-excerpt': 'Learn how to copy and paste emojis on any device \u2014 Windows, Mac, iPhone, Android, and more.',
      'article-en-meanings-title': 'Emoji Meanings \u2014 Complete List of Emoji Meanings and Symbols',
      'article-en-meanings-excerpt': 'Discover what each emoji really means with our complete emoji dictionary.',
      'article-fr-guide-title': 'Comment Copier et Coller des Emojis \u2014 Guide Complet',
      'article-fr-guide-excerpt': 'Apprenez \u00e0 copier et coller des emojis sur tous vos appareils. Guide complet pour Windows, Mac, iPhone, Android et outils en ligne.',
      'article-fr-meanings-title': 'Signification des Emojis \u2014 Liste Compl\u00e8te des Significations',
      'article-fr-meanings-excerpt': 'D\u00e9couvrez ce que chaque emoji signifie vraiment. Des smileys aux c\u0153urs en passant par les animaux et les symboles, apprenez la signification de 50+ emojis populaires.',
      'read-more-en': 'Read More \u2192',
      'read-more-fr': 'Lire la suite \u2192',
      'geo_def': '<strong>Copier-coller d\u2019emoji</strong> est un outil en ligne gratuit qui vous permet de parcourir des milliers d\u2019emojis et de les copier en un clic. Recherchez par mot-cl\u00e9 ou cat\u00e9gorie et collez-les o\u00f9 vous voulez.'
    }
  };

  let currentLang = localStorage.getItem('cmeLang') ||
    (navigator.language && navigator.language.startsWith('fr') ? 'fr' : 'en');

  function t(key) {
    return LANG[currentLang] && LANG[currentLang][key] !== undefined
      ? LANG[currentLang][key]
      : (LANG['en'][key] || key);
  }

  function tFormatted(key, replacements) {
    let val = t(key);
    if (replacements) {
      for (const [k, v] of Object.entries(replacements)) {
        val = val.replace('{' + k + '}', v);
      }
    }
    return val;
  }

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('cmeLang', lang);
    applyTranslations();
    // Dispatch event for app.js to re-render
    document.dispatchEvent(new CustomEvent('langChanged', { detail: { lang: currentLang } }));
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
      el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function(el) {
      el.title = t(el.getAttribute('data-i18n-title'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function(el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    // Update dynamic emoji count if exists
    var countEl = document.getElementById('emojiCount');
    if (countEl && window.emojiApp && window.emojiApp.filteredCount !== undefined) {
      countEl.textContent = tFormatted('emoji-count', { count: window.emojiApp.filteredCount });
    }
  }

  // Expose globally
  window.emojiLang = {
    t: t,
    tFormatted: tFormatted,
    setLang: setLang,
    getLang: function() { return currentLang; }
  };

  // Auto-apply on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyTranslations);
  } else {
    applyTranslations();
  }
})();
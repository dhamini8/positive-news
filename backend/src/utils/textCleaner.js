// Remove HTML tags from text
const removeHtmlTags = (text) => {
  if (!text) return '';
  return text.replace(/<[^>]*>/g, '');
};

// Remove extra whitespace
const removeExtraWhitespace = (text) => {
  if (!text) return '';
  return text.replace(/\s+/g, ' ').trim();
};

// Remove special characters but keep basic punctuation
const removeSpecialChars = (text) => {
  if (!text) return '';
  return text.replace(/[^\w\s.,!?-]/g, '');
};

// Clean text - main function
const cleanText = (text) => {
  if (!text) return '';
  
  let cleaned = text;
  
  // Remove HTML tags
  cleaned = removeHtmlTags(cleaned);
  
  // Remove special characters
  cleaned = removeSpecialChars(cleaned);
  
  // Remove extra whitespace
  cleaned = removeExtraWhitespace(cleaned);
  
  return cleaned;
};

// Truncate text to specific length
const truncateText = (text, maxLength = 200) => {
  if (!text) return '';
  
  if (text.length <= maxLength) return text;
  
  return text.substring(0, maxLength).trim() + '...';
};

// Extract plain text from article content
const extractPlainText = (html) => {
  if (!html) return '';
  
  // Remove HTML tags
  let text = removeHtmlTags(html);
  
  // Decode HTML entities
  text = text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
  
  // Clean up
  text = removeExtraWhitespace(text);
  
  return text;
};

module.exports = {
  cleanText,
  removeHtmlTags,
  removeExtraWhitespace,
  removeSpecialChars,
  truncateText,
  extractPlainText,
};

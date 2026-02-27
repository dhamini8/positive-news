const cron = require('node-cron');
const News = require('../models/News');
const { fetchPositiveNews, formatArticle } = require('../services/newsFetcher');
const { isPositiveNews, calculatePositivityScore } = require('../services/classifier');
const { detectCategory } = require('../services/categorizer');

// Fetch and store positive news
const fetchAndStoreNews = async () => {
  try {
    console.log('Starting news fetch job (Strict Pipeline)...');

    // STEP 1: Fetch candidate articles
    const articles = await fetchPositiveNews();
    console.log(`Fetched ${articles.length} candidates`);

    let savedCount = 0;
    let skippedCount = 0;

    for (const article of articles) {
      try {
        // Format article
        const formattedArticle = formatArticle(article);
        const { title, description, content } = formattedArticle;

        // STEP 2 & 3: Combine & Clean Text (Implicit in classifier check, but logic holds)
        const fullText = `${title || ''} ${description || ''} ${content || ''}`;

        // STEP 4 & 5: Check Logic (Hard Filter + Positive Score)
        // isPositiveNews now contains containsBlockedWords() check AND score >= 3 check
        const isPosResult = isPositiveNews(formattedArticle);
        if (!isPosResult) {
          // Logic: If blocked words exist -> Reject
          // Logic: If score < 3 -> Reject
          skippedCount++;
          console.log(`❌ Rejected: "${title?.substring(0, 60)}..." (Failed positivity check)`);
          continue;
        }

        // STEP 6: Category Classification
        // detectCategory uses first-match-wins map
        const category = detectCategory(fullText);

        // STEP 7: Final Validation (Quality Check)
        if (!title || title.length < 10 || !description || !content) {
          skippedCount++;
          continue;
        }

        // Check for duplicates
        const existingNews = await News.findOne({
          sourceUrl: formattedArticle.sourceUrl
        });

        if (existingNews) {
          skippedCount++;
          console.log(`⏭️  Duplicate: "${title?.substring(0, 60)}..."`);
          continue;
        }

        // Calculate score for storage
        const positivityScore = calculatePositivityScore(fullText);

        // STEP 8: Store in Database
        await News.create({
          ...formattedArticle,
          positivityScore, // Now storing raw integer score
          category,
          isApproved: true,
        });
        console.log(`✅ Saved: "${title?.substring(0, 60)}..." [${category}] Score: ${positivityScore}`);        savedCount++;

      } catch (error) {
        // Silent error handling - errors are tracked in skippedCount
        skippedCount++;
      }
    }

    console.log(`Pipeline completed. Saved: ${savedCount}, Skipped: ${skippedCount}`);
  } catch (error) {
    console.error('Error in fetch news job:', error.message);
  }
};

// Schedule job to run every 6 hours
const startNewsJob = () => {
  console.log('Starting news fetch cron job...');

  // Run every 6 hours to avoid rate limits: 0 */6 * * *
  cron.schedule('0 */6 * * *', () => {
    console.log('Running scheduled news fetch...');
    fetchAndStoreNews();
  });

  // Run immediately on startup
  fetchAndStoreNews();
};

// Manual trigger for testing
const triggerManualFetch = async () => {
  console.log('Manual news fetch triggered');
  await fetchAndStoreNews();
};

module.exports = {
  startNewsJob,
  fetchAndStoreNews,
  triggerManualFetch,
};

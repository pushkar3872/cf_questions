const { getUserSubmissions } = require('../utils/cfApi');
const { streamPdfForRating } = require('../utils/pdfGenerator');

const getTargetRatings = () => Array.from({ length: (2500 - 800) / 100 + 1 }, (_, i) => 800 + i * 100);

const getStats = async (req, res) => {
  const { handle } = req.params;
  const targetRatings = getTargetRatings();

  try {
    const submissions = await getUserSubmissions(handle);

    const solvedProblems = submissions
      .filter(sub => sub.verdict === 'OK' && sub.problem.rating && targetRatings.includes(sub.problem.rating))
      .map(sub => ({
        id: `${sub.problem.contestId}${sub.problem.index}`,
        rating: sub.problem.rating
      }));

    const uniqueProblems = Array.from(new Map(solvedProblems.map(p => [p.id, p])).values());

    const stats = targetRatings.reduce((acc, rating) => {
      acc[rating] = uniqueProblems.filter(p => p.rating === rating).length;
      return acc;
    }, {});

    res.json({
      success: true,
      handle,
      stats
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const generatePdfStream = async (req, res) => {
  const { handle, rating } = req.params;
  const ratingNum = parseInt(rating);

  try {
    const submissions = await getUserSubmissions(handle);

    const problems = submissions
      .filter(sub => sub.verdict === 'OK' && sub.problem.rating === ratingNum)
      .map(sub => ({
        contestId: sub.problem.contestId,
        index: sub.problem.index,
        name: sub.problem.name
      }));

    const uniqueProblems = Array.from(new Map(problems.map(p => [`${p.contestId}${p.index}`, p])).values());

    if (uniqueProblems.length === 0) {
      return res.status(404).send('No problems found for this rating');
    }

    streamPdfForRating(res, handle, ratingNum, uniqueProblems);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = { getStats, generatePdfStream };

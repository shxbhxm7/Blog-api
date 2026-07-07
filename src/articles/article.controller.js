const Article = require("./article.model");

async function getArticles(req, res) {
  const { tag, from, to } = req.query;

  const filter = {};
  if (tag) filter.tags = tag;
  if (from || to) {
    filter.publishedAt = {};
    if (from) filter.publishedAt.$gte = new Date(from);
    if (to) filter.publishedAt.$lte = new Date(to);
  }
  const articles = await Article.find(filter).sort({ publishedAt: -1 });
  res.json(articles);
}

async function getArticleById(req, res) {
  const { id } = req.params;
  const article = await Article.findById(id);
  if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }
  res.json(article);
}

async function createArticle(req, res) {
  const { title, content, tags } = req.body;
  const article = new Article({ title, content, tags });
  await article.save(); // Saves article to the database and performs validation
  res.status(201).json(article);
}

async function updateArticle(req, res) {
  const { id } = req.params;
  const updated = await Article.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!updated) {
    return res.status(404).json({ message: "Article not found" });
  }
  res.json(updated);
}

async function deleteArticle(req, res) {
  const { id } = req.params;
  const deleted = await Article.findByIdAndDelete(id);
  if (!deleted) {
    return res.status(404).json({ error: "Article not found" });
  }
  res.status(204).send();
}

module.exports = {
  getArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
};

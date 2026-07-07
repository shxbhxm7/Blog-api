const express = require("express");
const router = express.Router();
const articleController = require("./article.controller");
const {
  createArticleRules,
  updateArticleRules,
  idParamRule,
  validate,
} = require("./article.validator");

router.get("/", articleController.getArticles);
router.get("/:id", idParamRule, validate, articleController.getArticleById);
router.post("/", createArticleRules, validate, articleController.createArticle);
router.put(
  "/:id",
  updateArticleRules,
  validate,
  articleController.updateArticle,
);
router.delete("/:id", idParamRule, validate, articleController.deleteArticle);

module.exports = router;

const { body, param, validationResult } = require("express-validator");

const createArticleRules = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isString()
    .withMessage("Title must be a string")
    .trim(),
  body("content")
    .notEmpty()
    .withMessage("Content is required")
    .isString()
    .withMessage("Content must be a string"),
  body("tags")
    .optional()
    .isArray()
    .withMessage("Tags must be an array of strings"),
];

const updateArticleRules = [
  param("id").isMongoId().withMessage("Invalid article ID"),
  body("title")
    .optional()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isString()
    .withMessage("Title must be a string")
    .trim(),
  body("content")
    .optional()
    .notEmpty()
    .withMessage("Content cannot be empty")
    .isString()
    .withMessage("Content must be a string"),
  body("tags")
    .optional()
    .isArray()
    .withMessage("Tags must be an array of strings"),
];

const idParamRule = [param("id").isMongoId().withMessage("Invalid article ID")];

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

module.exports = {
  createArticleRules,
  updateArticleRules,
  idParamRule,
  validate,
};

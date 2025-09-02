const Joi = require("joi");

const createPostSchema = Joi.object({
  title: Joi.string().required(),
  content: Joi.string().required(),
  autherId: Joi.string().required(),
});

const updatePostSchema = createPostSchema.fork(
  ["title", "content", "autherId"],
  (schema) => schema.optional()
);

module.exports = { createPostSchema, updatePostSchema };

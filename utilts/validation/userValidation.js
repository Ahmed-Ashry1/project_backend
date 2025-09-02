const Joi = require("joi");

const createUserSchema = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("admin", "user").optional(),
  bio: Joi.string().optional(),
});

const updateUserPutSchema = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("admin", "user").optional(),
  bio: Joi.string().optional(),
});

const updateUserSchema = createUserSchema.fork(
  ["name", "email", "password", "role", "bio"],
  (schema) => schema.optional()
);

module.exports = { createUserSchema, updateUserPutSchema, updateUserSchema };

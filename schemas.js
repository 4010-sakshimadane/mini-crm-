const Joi = require('joi');

exports.registerSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

exports.loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

exports.customerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().optional().allow(''),
  phone: Joi.string().optional().allow(''),
  company: Joi.string().optional().allow('')
});

exports.leadSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().optional().allow(''),
  status: Joi.string().valid('New','Contacted','Converted','Lost').optional(),
  value: Joi.number().min(0).optional()
});

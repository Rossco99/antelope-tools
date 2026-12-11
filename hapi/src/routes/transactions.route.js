const Joi = require('joi')

const { rangeUtil } = require('../utils')

const { transactionsService } = require('../services')

module.exports = {
  method: 'POST',
  path: '/transactions',
  handler: ({ payload: { input } }) =>
    transactionsService.getTransactions(input.range),
  options: {
    validate: {
      payload: Joi.object({
        input: Joi.object({
          range: Joi.string()
            .valid(...rangeUtil.RANGES)
            .required()
        }).required()
      }).options({ stripUnknown: true })
    },
    auth: false
  }
}

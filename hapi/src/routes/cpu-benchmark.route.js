const Joi = require('joi')

const { rangeUtil } = require('../utils')

const { cpuService } = require('../services')

module.exports = {
  method: 'POST',
  path: '/cpu-benchmark',
  handler: ({ payload: { input } }) => cpuService.getBenchmark(input.range),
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

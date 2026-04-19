import { StatusCodes } from 'http-status-codes';
import ERROR_CODES from '../../../shared/constants/system/errorConstants.js';
import LOG_LEVELS from '../../../shared/constants/system/loggerConstants.js';
import debugLog from '../../../shared/utils/debug/debugLog.js';

const { INTERNAL_SERVER_ERROR, BAD_REQUEST } = StatusCodes;

const apiErrorMiddleware = (err, req, res, next) => {
  const { GENERIC_ERRORS } = ERROR_CODES;
  const { LOG_ERROR } = LOG_LEVELS;

  let statusCode = err.statusCode || INTERNAL_SERVER_ERROR;
  let errorCode = err.errorCode || GENERIC_ERRORS.INTERNAL_SERVER_ERROR;

  // TODO: Refactor at least
  if (err.name === 'ValidationError') {
    statusCode = BAD_REQUEST;
    const firstError = Object.values(err.errors)[0];
    errorCode = firstError.message;
  }

  debugLog(
    `API Error [${req.method} ${req.url}]: ${err.message}`,
    {
      stack: err.stack,
      errorCode,
      statusCode,
    },
    LOG_ERROR,
  );

  return res.status(statusCode).json({
    success: false,
    code: errorCode,
  });
};

export default apiErrorMiddleware;

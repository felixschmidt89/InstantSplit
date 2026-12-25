import { StatusCodes } from 'http-status-codes';
import ERROR_CODES from '../../../shared/constants/system/errorConstants.js';
import ApiError from '../../utils/errors/ApiError.js';

const { BAD_REQUEST } = StatusCodes;
const { GROUP_ERRORS } = ERROR_CODES;

const validateGroupCodeMiddleware = (req, res, next) => {
  const { groupCode } = req.context;

  if (!groupCode) {
    return next(new ApiError(BAD_REQUEST, GROUP_ERRORS.NOT_FOUND));
  }

  next();
};

export default validateGroupCodeMiddleware;

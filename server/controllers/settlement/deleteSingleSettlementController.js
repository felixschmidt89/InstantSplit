import { StatusCodes } from 'http-status-codes';
import deleteSingleSettlementService from '../../services/settlement/deleteSingleSettlementService.js';
import API_ROUTES from '../../../shared/constants/api/apiRouteConstants.js';
import ERROR_CODES from '../../../shared/constants/system/errorConstants.js';
import ApiError from '../../utils/errors/ApiError.js';

const { NO_CONTENT, NOT_FOUND } = StatusCodes;
const { SETTLEMENT_ID } = API_ROUTES.URL_PARAMS;
const { SETTLEMENT_ERRORS } = ERROR_CODES;

const deleteSingleSettlementController = async (req, res, next) => {
  try {
    const { groupCode } = req.context;
    const { [SETTLEMENT_ID]: settlementId } = req.params;

    const isDeleted = await deleteSingleSettlementService(
      groupCode,
      settlementId,
    );

    if (!isDeleted) {
      throw new ApiError(NOT_FOUND, SETTLEMENT_ERRORS.NOT_FOUND);
    }

    return res.status(NO_CONTENT).send();
  } catch (error) {
    next(error);
  }
};

export default deleteSingleSettlementController;

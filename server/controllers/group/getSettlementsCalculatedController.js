import { StatusCodes } from 'http-status-codes';
import getSettlementsCalculatedService from '../../services/group/getSettlementsCalculatedService.js';

const { OK } = StatusCodes;

const getSettlementsCalculatedController = async (req, res, next) => {
  try {
    const { groupCode } = req.context;

    const settlementsCalculated =
      await getSettlementsCalculatedService(groupCode);

    return res.status(OK).json({
      success: true,
      data: { settlementsCalculated },
    });
  } catch (error) {
    next(error);
  }
};

export default getSettlementsCalculatedController;

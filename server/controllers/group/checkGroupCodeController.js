import { StatusCodes } from 'http-status-codes';
import checkGroupCodeService from '../../services/group/checkGroupCodeService.js';

const { OK } = StatusCodes;

const checkGroupCodeController = async (req, res, next) => {
  try {
    const { groupCode } = req.context;

    const exists = await checkGroupCodeService(groupCode);

    return res.status(OK).json({
      success: true,
      data: { exists },
    });
  } catch (error) {
    next(error);
  }
};

export default checkGroupCodeController;

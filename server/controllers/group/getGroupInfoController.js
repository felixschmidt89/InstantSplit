import { StatusCodes } from 'http-status-codes';
import getGroupInfoService from '../../services/group/getGroupInfoService.js';

const { OK } = StatusCodes;

const getGroupInfoController = async (req, res, next) => {
  try {
    const { groupCode } = req.context;

    const group = await getGroupInfoService(groupCode);

    return res.status(OK).json({
      success: true,
      data: { group },
    });
  } catch (error) {
    next(error);
  }
};

export default getGroupInfoController;

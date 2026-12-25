import { StatusCodes } from 'http-status-codes';
import changeGroupNameService from '../../services/group/changeGroupNameService.js';

const { OK } = StatusCodes;

const changeGroupNameController = async (req, res, next) => {
  try {
    const { groupCode } = req.context;
    const { name } = req.body;

    const group = await changeGroupNameService({ groupCode, name });

    return res.status(OK).json({
      success: true,
      data: { group },
    });
  } catch (error) {
    next(error);
  }
};

export default changeGroupNameController;

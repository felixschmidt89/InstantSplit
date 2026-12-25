import { StatusCodes } from 'http-status-codes';
import getGroupExpensesTotalService from '../../services/expense/getGroupExpensesTotalService.js';

const { OK } = StatusCodes;

const getGroupExpensesTotalController = async (req, res, next) => {
  try {
    const { groupCode } = req.context;

    const expensesTotal = await getGroupExpensesTotalService(groupCode);

    return res.status(OK).json({
      success: true,
      data: { expensesTotal },
    });
  } catch (error) {
    next(error);
  }
};

export default getGroupExpensesTotalController;

import { StatusCodes } from 'http-status-codes';
import createPaymentService from '../../services/payment/createPaymentService.js';
import PAYMENT_CONSTANTS from '../../../shared/constants/models/paymentConstants.js';
import ERROR_CODES from '../../../shared/constants/system/errorConstants.js';

const { CREATED, CONFLICT } = StatusCodes;
const { PAYMENT_FIELDS } = PAYMENT_CONSTANTS;
const { PAYMENT_ERRORS } = ERROR_CODES;

const createPaymentController = async (req, res, next) => {
  try {
    const {
      [PAYMENT_FIELDS.MAKER]: paymentMaker,
      [PAYMENT_FIELDS.RECIPIENT]: paymentRecipient,
      [PAYMENT_FIELDS.AMOUNT]: paymentAmount,
    } = req.body;

    const { groupCode } = req.context;

    if (paymentMaker === paymentRecipient) {
      return res.status(CONFLICT).json({
        success: false,
        code: PAYMENT_ERRORS.SAME_MAKER_RECIPIENT,
      });
    }

    const payment = await createPaymentService({
      [PAYMENT_FIELDS.MAKER]: paymentMaker,
      [PAYMENT_FIELDS.RECIPIENT]: paymentRecipient,
      [PAYMENT_FIELDS.AMOUNT]: paymentAmount,
      groupCode,
    });

    return res.status(CREATED).json({
      success: true,
      data: { payment },
    });
  } catch (error) {
    next(error);
  }
};

export default createPaymentController;

import { StatusCodes } from 'http-status-codes';
import updatePaymentService from '../../services/payment/updatePaymentService.js';
import PAYMENT_CONSTANTS from '../../../shared/constants/models/paymentConstants.js';
import API_ROUTES from '../../../shared/constants/api/apiRouteConstants.js';
import ERROR_CODES from '../../../shared/constants/system/errorConstants.js';

const { OK, NOT_FOUND, CONFLICT } = StatusCodes;
const { PAYMENT_FIELDS } = PAYMENT_CONSTANTS;
const { PAYMENT_ID } = API_ROUTES.URL_PARAMS;
const { PAYMENT_ERRORS } = ERROR_CODES;

const updatePaymentController = async (req, res, next) => {
  try {
    const { [PAYMENT_ID]: paymentId } = req.params;
    const {
      [PAYMENT_FIELDS.MAKER]: paymentMaker,
      [PAYMENT_FIELDS.RECIPIENT]: paymentRecipient,
      [PAYMENT_FIELDS.AMOUNT]: paymentAmount,
    } = req.body;

    if (paymentMaker && paymentRecipient && paymentMaker === paymentRecipient) {
      return res.status(CONFLICT).json({
        success: false,
        code: PAYMENT_ERRORS.SAME_MAKER_RECIPIENT,
      });
    }

    const updatedPayment = await updatePaymentService(paymentId, {
      [PAYMENT_FIELDS.MAKER]: paymentMaker,
      [PAYMENT_FIELDS.RECIPIENT]: paymentRecipient,
      [PAYMENT_FIELDS.AMOUNT]: paymentAmount,
    });

    if (!updatedPayment) {
      return res.status(NOT_FOUND).json({
        success: false,
        code: PAYMENT_ERRORS.NOT_FOUND,
      });
    }

    return res.status(OK).json({
      success: true,
      data: { payment: updatedPayment },
    });
  } catch (error) {
    next(error);
  }
};

export default updatePaymentController;

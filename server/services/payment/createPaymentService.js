import { StatusCodes } from 'http-status-codes';
import COMMON_CONSTANTS from '../../../shared/constants/models/commonConstants.js';
import PAYMENT_CONSTANTS from '../../../shared/constants/models/paymentConstants.js';
import ERROR_CODES from '../../../shared/constants/system/errorConstants.js';
import Payment from '../../models/Payment.js';
import Member from '../../models/Member.js';
import ApiError from '../../utils/errors/ApiError.js';

const { COMMON_FIELDS } = COMMON_CONSTANTS;
const { PAYMENT_FIELDS } = PAYMENT_CONSTANTS;
const { MEMBER_ERRORS } = ERROR_CODES;

const createPaymentService = async (paymentData) => {
  const {
    [PAYMENT_FIELDS.MAKER]: makerId,
    [PAYMENT_FIELDS.RECIPIENT]: recipientId,
    [COMMON_FIELDS.GROUP_CODE]: groupCode,
  } = paymentData;

  const payment = new Payment(paymentData);
  await payment.validate();

  const members = await Member.find({
    [COMMON_FIELDS.ID]: { $in: [makerId, recipientId] },
    [COMMON_FIELDS.GROUP_CODE]: groupCode,
  }).select(COMMON_FIELDS.ID);

  if (members.length !== 2) {
    throw new ApiError(StatusCodes.NOT_FOUND, MEMBER_ERRORS.NOT_FOUND);
  }

  await payment.save();
  await Member.refreshTotals([makerId, recipientId]);

  return payment;
};

export default createPaymentService;

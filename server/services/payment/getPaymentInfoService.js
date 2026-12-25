import MEMBER_CONSTANTS from '../../../shared/constants/models/memberConstants.js';
import PAYMENT_CONSTANTS from '../../../shared/constants/models/paymentConstants.js';
import Payment from '../../models/Payment.js';

const { MEMBER_FIELDS } = MEMBER_CONSTANTS;
const { PAYMENT_FIELDS } = PAYMENT_CONSTANTS;

const getPaymentInfoService = async (paymentId) => {
  const payment = await Payment.findById(paymentId)
    .populate(PAYMENT_FIELDS.MAKER, MEMBER_FIELDS.NAME)
    .populate(PAYMENT_FIELDS.RECIPIENT, MEMBER_FIELDS.NAME)
    .lean();

  return payment;
};

export default getPaymentInfoService;

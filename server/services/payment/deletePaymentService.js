import PAYMENT_CONSTANTS from '../../../shared/constants/models/paymentConstants.js';
import Payment from '../../models/Payment.js';
import Member from '../../models/Member.js';

const { PAYMENT_FIELDS } = PAYMENT_CONSTANTS;

const deletePaymentService = async (paymentId) => {
  const payment = await Payment.findById(paymentId).lean();

  if (!payment) return null;

  await Payment.findByIdAndDelete(paymentId);

  const affectedMemberIds = [
    payment[PAYMENT_FIELDS.MAKER],
    payment[PAYMENT_FIELDS.RECIPIENT],
  ];

  await Member.refreshTotals(affectedMemberIds);

  return true;
};

export default deletePaymentService;

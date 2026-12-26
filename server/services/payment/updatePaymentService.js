import PAYMENT_CONSTANTS from '../../../shared/constants/models/paymentConstants.js';
import Payment from '../../models/Payment.js';
import Member from '../../models/Member.js';

const { PAYMENT_FIELDS } = PAYMENT_CONSTANTS;

const updatePaymentService = async (paymentId, updateData) => {
  const oldPayment = await Payment.findById(paymentId).lean();
  if (!oldPayment) return null;

  const updatedPayment = await Payment.findByIdAndUpdate(
    paymentId,
    updateData,
    { returnDocument: 'after', runValidators: true },
  );

  const affectedIds = [
    oldPayment[PAYMENT_FIELDS.MAKER],
    oldPayment[PAYMENT_FIELDS.RECIPIENT],
    updatedPayment[PAYMENT_FIELDS.MAKER],
    updatedPayment[PAYMENT_FIELDS.RECIPIENT],
  ];

  const uniqueAffectedIds = [
    ...new Set(affectedIds.map((id) => id.toString())),
  ];

  await Member.refreshTotals(uniqueAffectedIds);

  return updatedPayment;
};

export default updatePaymentService;

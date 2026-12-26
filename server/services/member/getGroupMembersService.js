import Member from '../../models/Member.js';
import MEMBER from '../../../shared/constants/models/memberConstants.js';
import COMMON from '../../../shared/constants/models/commonConstants.js';

const { MEMBER_FIELDS } = MEMBER;
const { COMMON_FIELDS } = COMMON;

const getGroupMembersService = async (groupCode) => {
  const members = await Member.find({
    [COMMON_FIELDS.GROUP_CODE]: groupCode,
  }).select(
    `${MEMBER_FIELDS.NAME} ${MEMBER_FIELDS.EXPENSES_PAID} ${MEMBER_FIELDS.EXPENSES_BENEFITTED} ${MEMBER_FIELDS.PAYMENTS_MADE} ${MEMBER_FIELDS.PAYMENTS_RECEIVED} ${COMMON_FIELDS.GROUP_CODE} ${COMMON_FIELDS.CREATED_AT}`,
  );

  // Sorted here, since a MongoDB collation would bypass the group code index.
  return members.sort((a, b) =>
    a[MEMBER_FIELDS.NAME].localeCompare(b[MEMBER_FIELDS.NAME]),
  );
};

export default getGroupMembersService;

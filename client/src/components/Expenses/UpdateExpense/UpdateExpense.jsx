import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { useGroupContext } from "../../../context/GroupContext";
import { useGlobalError } from "../../../context/ErrorContext.jsx";
import updateExpense from "../../../api/expenses/updateExpense";
import { handleApiErrors } from "../../../utils/errorUtils";
import STYLES from "../../../constants/stylesConstants";
import COMMON_CONSTANTS from "../../../../../shared/constants/models/commonConstants.js";
import EXPENSE_CONSTANTS from "../../../../../shared/constants/models/expenseConstants.js";
import NAV_LINKS from "../../../constants/clientRouteLinks.js";

import ExpenseDescriptionInput from "../ExpenseDescriptionInput/ExpenseDescriptionInput";
import ExpenseAmountInput from "../ExpenseAmountInput/ExpenseAmountInput";
import ExpensePayerSelect from "../ExpensePayerSelect/ExpensePayerSelect";
import ExpenseBeneficiariesInput from "../ExpenseBeneficiariesInput/ExpenseBeneficiariesInput";

import styles from "./UpdateExpense.module.css";
import debugLog from "../../../../../shared/utils/debug/debugLog.js";

const { INSTANT_SPLIT } = NAV_LINKS.STATIC;
const { COMMON_FIELDS } = COMMON_CONSTANTS;
const { EXPENSE_FIELDS } = EXPENSE_CONSTANTS;
const buttonStyles = STYLES;

const UpdateExpense = ({
  expenseInfo,
  groupCode,
  expenseId,
  navigateTo = INSTANT_SPLIT,
}) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showError } = useGlobalError();

  const { groupMembers } = useGroupContext();

  const storedExpenseDescription = expenseInfo?.description;
  const storedExpenseAmount = expenseInfo?.amount;
  const storedExpensePayer = expenseInfo?.payer;
  const storedBeneficiaries = expenseInfo?.beneficiaries;

  const [expenseDescription, setExpenseDescription] = useState(
    storedExpenseDescription,
  );
  const [expenseAmount, setExpenseAmount] = useState(storedExpenseAmount);
  const [expensePayer, setExpensePayer] = useState(storedExpensePayer);
  const [selectedBeneficiaries, setSelectedBeneficiaries] = useState(
    storedBeneficiaries || [],
  );

  const [hasFormChanged, setHasFormChanged] = useState(false);
  const [error, setError] = useState(null);

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    if (!expensePayer) {
      showError(t("expenses-router-bad-request-error-missing-expense-payer"));
      return;
    }

    if (!selectedBeneficiaries.length) {
      showError(
        t(
          "expenses-router-bad-request-error-at-least-1-expense-beneficiary-is-required",
        ),
      );
      return;
    }

    if (!expenseAmount) {
      showError(
        t("expenses-router-unprocessable-error-expense-amount-missing"),
      );
      return;
    }

    try {
      const payload = {
        [COMMON_FIELDS.ID]: expenseId,
        [COMMON_FIELDS.GROUP_CODE]: groupCode,
        [EXPENSE_FIELDS.DESCRIPTION]: expenseDescription,
        [EXPENSE_FIELDS.AMOUNT]: parseFloat(expenseAmount),
        [EXPENSE_FIELDS.PAYER]: expensePayer._id,
        [EXPENSE_FIELDS.BENEFICIARIES]: selectedBeneficiaries.map(
          (beneficiary) => beneficiary._id,
        ),
      };

      await updateExpense(payload);

      navigate(navigateTo);
    } catch (err) {
      if (err?.response) {
        handleApiErrors(err, setError, "expenses", showError, t);
      } else {
        const genericMessage = t("generic-error-message");
        setError(genericMessage);
        debugLog("Error updating expense", { error: err.message });
        showError(genericMessage);
      }
    }
  };

  const isSubmitButtonVisible = hasFormChanged;

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleFormSubmit}>
        <ExpenseDescriptionInput
          value={expenseDescription}
          onDescriptionChange={setExpenseDescription}
          setFormChanged={setHasFormChanged}
          isUpdate
        />

        <ExpenseAmountInput
          value={expenseAmount}
          onAmountChange={setExpenseAmount}
          setFormChanged={setHasFormChanged}
          isUpdate
        />

        <ExpensePayerSelect
          expensePayer={expensePayer}
          onPayerChange={setExpensePayer}
          groupMembers={groupMembers}
          setFormChanged={setHasFormChanged}
          isUpdate
        />

        <div className={styles.beneficiaries}>
          <ExpenseBeneficiariesInput
            expenseBeneficiaries={selectedBeneficiaries}
            setExpenseBeneficiaries={setSelectedBeneficiaries}
            groupMembers={groupMembers}
            setFormChanged={setHasFormChanged}
            isUpdate
          />
        </div>

        {isSubmitButtonVisible && (
          <Button style={buttonStyles} variant='contained' type='submit'>
            {t("update-expense-button-text")}
          </Button>
        )}
      </form>
    </div>
  );
};

export default UpdateExpense;

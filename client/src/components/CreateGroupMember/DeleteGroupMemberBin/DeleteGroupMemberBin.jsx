import { useState } from "react";
import { MdDelete } from "react-icons/md";
import { useTranslation } from "react-i18next";

import { useGroupContext } from "../../../context/GroupContext";
import useDeleteResource from "../../../hooks/useDeleteResource";
import ConfirmationModal from "../../ConfirmationModal/ConfirmationModal";

import styles from "./DeleteGroupMemberBin.module.css";

const DeleteGroupMemberBin = ({ memberId, groupMemberName }) => {
  const { t } = useTranslation();
  const { refreshGroupMembers } = useGroupContext();

  const [shouldShowConfirmationModal, setShouldShowConfirmationModal] =
    useState(false);

  const { deleteResource, error, resetError } = useDeleteResource(
    "members",
    memberId,
    null,
    refreshGroupMembers,
  );

  const handleShowConfirmation = () => setShouldShowConfirmationModal(true);
  const handleHideConfirmation = () => {
    setShouldShowConfirmationModal(false);
    resetError();
  };

  const handleDelete = async () => {
    try {
      await deleteResource();
      handleHideConfirmation();
    } catch {
      // The confirmation modal shows the error, also after a cancel while the delete ran.
      setShouldShowConfirmationModal(true);
    }
  };

  return (
    <div className={styles.container}>
      <span
        className={styles.link}
        onClick={handleShowConfirmation}
        role='button'>
        <MdDelete />
      </span>

      {shouldShowConfirmationModal && (
        <ConfirmationModal
          message={t("delete-group-member-bin-component-confirmation-message", {
            groupMemberName,
          })}
          onConfirm={handleDelete}
          onCancel={handleHideConfirmation}
          isVisible={shouldShowConfirmationModal}
          error={error}
        />
      )}
    </div>
  );
};

export default DeleteGroupMemberBin;

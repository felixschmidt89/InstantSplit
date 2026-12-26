import { useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import buttonStyles from "../../constants/stylesConstants";
import useDeleteResource from "../../hooks/useDeleteResource";
import ConfirmationModal from "../ConfirmationModal/ConfirmationModal";

import NAV_LINKS from "../../constants/clientRouteLinks.js";

import styles from "./DeleteResource.module.css";

const { INSTANT_SPLIT } = NAV_LINKS.STATIC;

const DeleteResource = ({
  resourceId,
  resourceType,
  route = INSTANT_SPLIT,
  isButton = true,
  navigateOnDelete = true,
  onDeleteResource,
}) => {
  const { t } = useTranslation();
  const [isConfirmationVisible, setIsConfirmationVisible] = useState(false);

  const redirectPath = navigateOnDelete ? route : undefined;

  const { deleteResource, error, resetError } = useDeleteResource(
    resourceType,
    resourceId,
    redirectPath,
  );

  const handleDelete = async () => {
    try {
      await deleteResource();

      setIsConfirmationVisible(false);
      if (onDeleteResource) await onDeleteResource();
    } catch {
      // The confirmation modal shows the error, also after a cancel while the delete ran.
      setIsConfirmationVisible(true);
    }
  };

  const handleShowConfirmation = () => setIsConfirmationVisible(true);
  const handleHideConfirmation = () => {
    setIsConfirmationVisible(false);
    resetError();
  };

  return (
    <div className={styles.container}>
      {isButton ? (
        <Button
          onClick={handleShowConfirmation}
          sx={buttonStyles}
          color='error'
          variant='outlined'
          type='button'
          endIcon={<DeleteIcon />}>
          {t("delete-resource-delete-copy")}
        </Button>
      ) : (
        <span
          className={styles.link}
          onClick={handleShowConfirmation}
          role='button'
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && handleShowConfirmation()}>
          {t("delete-resource-delete-copy")}
        </span>
      )}

      {isConfirmationVisible && (
        <ConfirmationModal
          message={t("delete-resource-confirmation-message")}
          onConfirm={handleDelete}
          onCancel={handleHideConfirmation}
          isVisible={isConfirmationVisible}
          error={error}
        />
      )}
    </div>
  );
};

export default DeleteResource;

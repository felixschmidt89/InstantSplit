import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

import STYLES from "../../../constants/stylesConstants.jsx";
import FormSubmitButton from "../../FormSubmitButton/FormSubmitButton.jsx";
import styles from "./CreateGroupForm.module.css";
import replaceSlashesWithDashes from "../../../../../shared/utils/strings/replaceSlashesWithDashes.js";
import useCreateGroup from "../../../hooks/groups/useCreateGroup.jsx";

const { plusFormSubmitButtonStyles } = STYLES;

const CreateGroupForm = ({ autoFocus = true }) => {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const inputRef = useRef(null);

  const { handleCreate, isLoading } = useCreateGroup();
  const [name, setName] = useState("");

  const isNameProvided = Boolean(name.trim().length);

  const onNameChange = (event) => {
    setName(replaceSlashesWithDashes(event.target.value));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isNameProvided || isLoading) return;

    await handleCreate(name, pathname);
  };

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  return (
    <form onSubmit={handleSubmit} className={styles.container}>
      <h2>{t("create-group-header")}</h2>

      <input
        className={styles.inputField}
        type='text'
        value={name}
        onChange={onNameChange}
        placeholder={t("create-group-group-name-placeholder")}
        ref={inputRef}
        disabled={isLoading}
      />

      {/* TODO: Styles dont work */}
      <FormSubmitButton
        {...plusFormSubmitButtonStyles}
        disabled={!isNameProvided || isLoading}
        isLoading={isLoading}
      />
    </form>
  );
};

export default CreateGroupForm;

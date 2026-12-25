import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useGlobalError } from "../../context/ErrorContext.jsx";
import { submitOnEnter } from "../../utils/form/submitOnEnter.js";
import NAV_LINKS from "../../constants/clientRouteLinks.js";
import FormSubmitButton from "../FormSubmitButton/FormSubmitButton.jsx";
import styles from "./ChangeResourceName.module.css";
import useUpdateResource from "../../hooks/useUpdateResource.jsx";
import STYLES from "../../constants/stylesConstants.jsx";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";
import GROUP_CONSTANTS from "../../../../shared/constants/models/groupConstants.js";
import MEMBER_CONSTANTS from "../../../../shared/constants/models/memberConstants.js";
import RESOURCE from "../../../../shared/constants/domain/resourceConstants.js";
import ERROR_CODES from "../../../../shared/constants/system/errorConstants.js";

const { INSTANT_SPLIT } = NAV_LINKS.STATIC;
const { sendFormSubmitButtonStyles } = STYLES;
const { COMMON_LIMITS } = COMMON_CONSTANTS;
const { GROUP_FIELDS } = GROUP_CONSTANTS;
const { MEMBER_FIELDS } = MEMBER_CONSTANTS;
const { RESOURCE_TYPES } = RESOURCE;
const { MEMBER_ERRORS } = ERROR_CODES;

const NAME_FIELDS = {
  [RESOURCE_TYPES.GROUP]: GROUP_FIELDS.NAME,
  [RESOURCE_TYPES.MEMBER]: MEMBER_FIELDS.NAME,
};

const ChangeResourceName = ({
  resourceId,
  resourceType,
  resourceName,
  headerText,
  inputWidth = 20,
  enableRedirect = true,
  redirectRoute = INSTANT_SPLIT,
  callback,
}) => {
  const inputRef = useRef(null);
  const { t } = useTranslation();

  const { showError } = useGlobalError();

  const [newResourceName, setNewResourceName] = useState(resourceName);
  const pluralResourceType = `${resourceType}s`;

  const { updateResource } = useUpdateResource(
    pluralResourceType,
    resourceId,
    enableRedirect ? redirectRoute : undefined,
    () => callback?.(newResourceName),
  );

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    if (!newResourceName.trim()) return;

    try {
      await updateResource({ [NAME_FIELDS[resourceType]]: newResourceName });
      inputRef.current?.blur();
    } catch (apiError) {
      const isNameTaken =
        apiError.response?.data?.code === MEMBER_ERRORS.ALREADY_EXISTS;

      showError(
        isNameTaken
          ? t("users-router-conflict-error-name-is-already-taken-in-this-group")
          : t("generic-error-message"),
      );
    }
  };

  const handleInputChange = (event) => {
    setNewResourceName(event.target.value);
  };

  return (
    <div className={styles.container}>
      {headerText && <h2 className={styles.header}>{headerText}</h2>}

      <form onSubmit={handleFormSubmit}>
        <input
          className={`${styles.inputField} ${styles.idleOnMount || ""}`.trim()}
          type='text'
          value={newResourceName}
          maxLength={COMMON_LIMITS.NAME_MAX_LENGTH}
          onChange={handleInputChange}
          placeholder={resourceName}
          style={{ width: `${inputWidth}rem` }}
          ref={inputRef}
          onKeyDown={submitOnEnter(handleFormSubmit)}
        />
        <FormSubmitButton {...sendFormSubmitButtonStyles} />
      </form>
    </div>
  );
};

export default ChangeResourceName;

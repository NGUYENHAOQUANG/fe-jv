import { useState } from "react";
import styles from "./styles.module.scss";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa6";
import classNames from "classnames";
function InputCommon({ label, type, isRequired = false, ...props }) {
  const {
    labelInput,
    boxInput,
    container,
    boxIcon,
    ErrorMessage,
    labelError,
    inputError,
  } = styles;

  const [showPassword, setShowPassword] = useState(false);

  const { formik, id } = props;

  const isPassword = type === "password";

  const isShowPassword = type === "password" && showPassword ? "text" : type;
  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const isErr = formik.touched[id] && formik.errors[id];
  const messageErr = formik.errors[id];

  return (
    <div className={container}>
      <div className={classNames(labelInput, { [labelError]: isErr })}>
        {label} {isErr && isRequired && <span>*</span>}
      </div>
      <div className={boxInput}>
        <input
          type={isShowPassword}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          value={formik.values[id]}
          {...props}
          className={classNames({ [inputError]: isErr })}
        />
        {isPassword && (
          <div className={boxIcon} onClick={handleShowPassword}>
            {showPassword ? <IoEyeOutline /> : <FaRegEyeSlash />}
          </div>
        )}
        {isErr && <div className={ErrorMessage}>{messageErr}</div>}
      </div>
    </div>
  );
}

export default InputCommon;

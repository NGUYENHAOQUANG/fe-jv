import styles from "./styles.module.scss";

function InputCustom({
  label,
  type = "text", // Mặc định là text nếu không truyền
  dataOptions = [], // Mặc định là mảng rỗng để không bao giờ bị lỗi map
  isRequired = false,
  register,
  isShowlabel = true,
  isError = false,
}) {
  const { container, labelCLS, error } = styles;

  const renderInput = () => {
    // LOGIC MỚI: Nếu có dataOptions thì hiển thị Select, ngược lại hiển thị Input
    // Hoặc kiểm tra nếu type === 'select'
    const isSelect = dataOptions.length > 0 || type === "select";

    if (isSelect) {
      return (
        <select {...register} defaultValue="" className={isError ? error : ""}>
          <option value="" disabled hidden>
            {label}
          </option>
          {/* Thêm dấu ? để an toàn tuyệt đối: dataOptions?.map */}
          {dataOptions &&
            dataOptions.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
        </select>
      );
    } else {
      return (
        <input
          type={type} // Truyền dynamic type (text, email, password, number...)
          className={isError ? error : ""}
          placeholder={label}
          {...register}
        />
      );
    }
  };

  return (
    <div className={container}>
      {isShowlabel && (
        <label className={labelCLS}>
          {label} {isRequired && <span>*</span>}
        </label>
      )}

      {renderInput()}
    </div>
  );
}

export default InputCustom;

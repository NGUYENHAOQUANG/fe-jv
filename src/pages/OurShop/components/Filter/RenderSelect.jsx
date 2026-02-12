import React from "react";

function RenderSelect({ data, className, getValue, type }) {
  return (
    <div>
      <select
        className={className}
        onChange={(e) => {
          getValue(e.target.value, type);
        }}
      >
        {data.map((item, index) => (
          <option key={index} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default RenderSelect;

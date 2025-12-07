// src/components/Select/Select.js
import { useFormContext, Controller } from "react-hook-form";
import { Select } from "antd";
import TextErrors from "../TextErrors/TextErrors";

const { Option } = Select;

const Select1 = ({ label, name, options, placeholder, ...rest }) => {
  const { control } = useFormContext();

  return (
    <div style={{ marginTop: 8 }}>
      {label && (
        <div htmlFor={name} style={{ marginBottom: 4, fontWeight: 500 }}>
          {label}
        </div>
      )}

      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <>
            <Select
              {...field}
              {...rest}
              id={name}
              allowClear
              placeholder={placeholder || "Choose select 1"}
              style={{
                width: "100%",
                ...(error ? { border: "1px solid red" } : {}),
              }}
              // "" → undefined để antd show placeholder
              value={field.value || undefined}
              onChange={(val) => field.onChange(val ?? "")}
              onClear={() => field.onChange("")}
            >
              {options.map((opt) => (
                <Option key={opt.value} value={opt.value}>
                  {opt.key}
                </Option>
              ))}
            </Select>

            {error && <TextErrors>{error.message}</TextErrors>}
          </>
        )}
      />
    </div>
  );
};

export default Select1;

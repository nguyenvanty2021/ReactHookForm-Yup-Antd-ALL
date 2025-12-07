// src/components/Checkbox/Checkbox.js
import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import { Checkbox as AntCheckbox } from "antd";
import TextErrors from "../TextErrors/TextErrors";

const Checkbox = ({ label, options, name, ...rest }) => {
  const { control } = useFormContext();

  return (
    <div style={{ marginTop: 8 }}>
      {label && <div style={{ marginBottom: 4, fontWeight: 500 }}>{label}</div>}

      <Controller
        name={name}
        control={control}
        defaultValue={[]}
        render={({ field, fieldState: { error } }) => {
          const value = Array.isArray(field.value) ? field.value : [];

          const toggle = (optionValue) => {
            const exists = value.includes(optionValue);
            const newValue = exists
              ? value.filter((v) => v !== optionValue)
              : [...value, optionValue];
            field.onChange(newValue);
          };

          return (
            <>
              {options.map((opt) => (
                <div key={opt.value} style={{ marginTop: 4 }}>
                  <AntCheckbox
                    {...rest}
                    checked={value.includes(opt.value)}
                    onChange={() => toggle(opt.value)}
                  >
                    {opt.key}
                  </AntCheckbox>
                </div>
              ))}

              {error && <TextErrors>{error.message}</TextErrors>}
            </>
          );
        }}
      />
    </div>
  );
};

export default Checkbox;

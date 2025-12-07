// src/components/Input/Input.js
import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import { Input as AntInput } from "antd";
import TextErrors from "../TextErrors/TextErrors";

const Input = ({ label, name, isPassword, ...rest }) => {
  const { control } = useFormContext();

  const FieldComponent = isPassword ? AntInput.Password : AntInput;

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
            <FieldComponent
              {...field}
              {...rest}
              id={name}
              style={{
                width: "100%",
                ...(error ? { border: "1px solid red" } : {}),
              }}
            />
            {error && <TextErrors>{error.message}</TextErrors>}
          </>
        )}
      />
    </div>
  );
};

export default Input;

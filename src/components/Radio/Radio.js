// src/components/Radio/Radio.js
import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import { Radio as AntRadio } from "antd";
import TextErrors from "../TextErrors/TextErrors";

const Radio = ({ label, options, name, ...rest }) => {
  const { control } = useFormContext();

  return (
    <div style={{ marginTop: 8 }}>
      {label && <div style={{ marginBottom: 4, fontWeight: 500 }}>{label}</div>}

      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <>
            <AntRadio.Group
              {...field}
              {...rest}
              onChange={(e) => field.onChange(e.target.value)}
            >
              {options.map((opt) => (
                <AntRadio key={opt.value} value={opt.value}>
                  {opt.key}
                </AntRadio>
              ))}
            </AntRadio.Group>

            {error && <TextErrors>{error.message}</TextErrors>}
          </>
        )}
      />
    </div>
  );
};

export default Radio;

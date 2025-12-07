// src/components/DatePickerUI/DatePickerUI.js
import { useFormContext, Controller } from "react-hook-form";
import { DatePicker } from "antd";
import TextErrors from "../TextErrors/TextErrors";

const DatePickerUI = ({ label, name, ...rest }) => {
  const { control } = useFormContext();

  return (
    <div style={{ marginTop: 8 }}>
      {label && <div style={{ marginBottom: 4, fontWeight: 500 }}>{label}</div>}

      <Controller
        name={name}
        control={control}
        defaultValue={null}
        render={({ field, fieldState: { error } }) => (
          <>
            <DatePicker
              {...rest}
              value={field.value}
              onChange={(val) => field.onChange(val)}
              format="DD/MM/YYYY"
              style={{
                width: "100%",
                border: error ? "1px solid red" : undefined,
              }}
            />
            {error && <TextErrors>{error.message}</TextErrors>}
          </>
        )}
      />
    </div>
  );
};

export default DatePickerUI;

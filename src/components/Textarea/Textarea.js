// src/components/Textarea/Textarea.js
import { useFormContext, Controller } from "react-hook-form";
import { Input } from "antd";
import TextErrors from "../TextErrors/TextErrors";

const { TextArea } = Input;

const Textarea = ({ label, name, ...rest }) => {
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
            <TextArea
              {...field}
              {...rest}
              id={name}
              rows={3}
              style={error ? { border: "1px solid red" } : {}}
            />
            {error && <TextErrors>{error.message}</TextErrors>}
          </>
        )}
      />
    </div>
  );
};

export default Textarea;

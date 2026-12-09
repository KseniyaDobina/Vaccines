import "./Field.css";

type FieldProps = {
    label?: string;
    name: string;
    placeholder?: string;
    type?: "text" | "email" | "number";
    required?: boolean;
    defaultValue?: string;
    min?: number;
    max?: number;
};

export function Field({
                          label,
                          name,
                          placeholder,
                          type = "text",
                          required,
                          defaultValue,
                          min,
                          max
                      }: FieldProps) {
    return (
        <label className="form-field">

            {label && (
                <span className="form-field__label">
                    {label}
                </span>
            )}

            <input
                name={name}
                type={type}
                placeholder={placeholder}
                required={required}
                defaultValue={defaultValue}
                className="form-field__input"
                min={min}
                max={max}
            />

        </label>
    );
}

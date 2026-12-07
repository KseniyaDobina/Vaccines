type FieldProps = {
    label: string;
    name: string;
    placeholder?: string;
    type?: string;
    required?: boolean;
    defaultValue?: string
};

export function Field({label, name, placeholder, type = "text", required, defaultValue}: {
    label: string;
    name: string;
    placeholder?: string;
    type?: string;
    required?: boolean;
    defaultValue?: string
}) {
    return <label className="block min-w-0"><span className="mb-2 block text-xs font-bold text-[#555872]">{label}</span><input
        name={name} type={type} placeholder={placeholder} required={required} defaultValue={defaultValue}
        className="h-12 w-full min-w-0 rounded-xl border border-[#aeb2c7] bg-white px-4 text-sm text-[#292b45] outline-none transition placeholder:text-[#666980] focus:border-[#4f64a3] focus:ring-3 focus:ring-[#6378b5]/25"/></label>;
}


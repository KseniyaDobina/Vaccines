export function ProfileData({label, value}: { label: string; value: string }) {
    return <div className="rounded-2xl bg-[#f5f5fb] p-4">
        <dt className="text-[10px] font-extrabold uppercase tracking-[.1em] text-[#666980]">{label}</dt>
        <dd className="mt-2 text-sm font-bold text-[#555872]">{value}</dd>
    </div>;
}


export function ProfilePhone({ phone }: { phone: string }) {
  const digits = phone.replace(/\D/g, "");
  const local = digits.startsWith("880") ? "0" + digits.slice(3) : digits;
  const formatted = local.length === 11 ? `${local.slice(0, 5)}-${local.slice(5)}` : phone;
  return (
    <p className="mt-2 text-center text-xs font-medium tabular-nums text-slate-600">
      {formatted}
    </p>
  );
}

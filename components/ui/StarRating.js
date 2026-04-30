// ✅ Make sure this is exactly how StarRating.js looks
export default function StarRating({ value = 0, onChange, readonly = false }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => !readonly && onChange?.(s)}
          className={`text-2xl transition-colors ${
            readonly ? "cursor-default" : "cursor-pointer"
          }`}
          style={{ color: s <= value ? "#F59E0B" : "#E5E7EB" }}
        >
          ★
        </button>
      ))}
    </div>
  );
}

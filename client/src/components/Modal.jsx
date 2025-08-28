export default function Modal({ open, onClose, children, className = "" }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* dialog */}
      <div className="relative z-10 mx-auto mt-10 w-[92%] max-w-xl rounded-2xl bg-white shadow-xl">
        <div className={"p-6 md:p-8 " + className}>{children}</div>
      </div>
    </div>
  );
}

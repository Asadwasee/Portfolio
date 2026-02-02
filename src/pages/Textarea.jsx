export function Textarea({ label, ...props }) {
  return (
    <div className="group">
      <label className="block mb-2 text-xs font-bold text-gray-400 uppercase tracking-widest group-focus-within:text-blue-600 transition-colors">
        {label}
      </label>
      <textarea
        rows="4"
        {...props}
        className="
          w-full rounded-2xl border-2 border-gray-100 bg-gray-50
          px-5 py-4 resize-none text-gray-800 placeholder:text-gray-400
          transition-all duration-300 outline-none
          focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/5
          hover:border-gray-200
        "
      />
    </div>
  );
}
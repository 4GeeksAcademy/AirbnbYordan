type TextInputProps = {
  id: string;
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "password";
};

export function TextInput({
  id,
  label,
  placeholder,
  type = "text",
}: TextInputProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="h-11 rounded-xl border border-zinc-300 bg-white px-3 text-zinc-900 outline-none transition focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-100"
      />
    </div>
  );
}

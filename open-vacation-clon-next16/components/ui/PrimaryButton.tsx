import Link from "next/link";

type PrimaryButtonProps = {
  label: string;
  href: string;
};

export function PrimaryButton({ label, href }: PrimaryButtonProps) {
  return (
    <Link
      className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 font-medium text-white transition-colors hover:bg-zinc-800"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
    </Link>
  );
}

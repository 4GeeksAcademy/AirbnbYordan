import Link from "next/link";

type RoomBreadcrumbProps = {
  title: string;
};

export const RoomBreadcrumb = ({ title }: RoomBreadcrumbProps) => {
  return (
    <nav className="flex items-center gap-2 text-sm text-zinc-600" aria-label="Breadcrumb">
      <Link href="/" className="font-medium hover:text-zinc-900">
        Inicio
      </Link>
      <span>/</span>
      <Link href="/catalog" className="font-medium hover:text-zinc-900">
        Catálogo
      </Link>
      <span>/</span>
      <span className="text-zinc-900">{title}</span>
    </nav>
  );
};

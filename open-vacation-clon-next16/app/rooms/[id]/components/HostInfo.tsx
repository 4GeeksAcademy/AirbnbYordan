import { UserAvatarIcon } from "@/components/icons/AirbnbIcons";

type HostInfoProps = {
  name: string;
  yearsHosting: number;
};

export const HostInfo = ({ name, yearsHosting }: HostInfoProps) => {
  return (
    <section className="flex items-center gap-4 border-y border-gray-200 py-5">
      <div
        className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-200 text-gray-600"
        aria-hidden="true"
      >
        <UserAvatarIcon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-base font-semibold text-zinc-900">Anfitrión: {name}</p>
        <p className="text-sm text-gray-500">{yearsHosting} años hospedando</p>
      </div>
    </section>
  );
};

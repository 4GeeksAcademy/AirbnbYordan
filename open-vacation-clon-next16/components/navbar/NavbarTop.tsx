import { AirbnbLogoIcon, GlobeIcon, MenuIcon, UserAvatarIcon } from "@/components/icons/AirbnbIcons";

const tabs = ["Alojamientos", "Experiencias", "Servicios"];

export const NavbarTop = () => {
  return (
    <div className="flex items-center justify-between pb-3 md:pb-4">
      <div className="flex items-center gap-2">
        <AirbnbLogoIcon className="h-8 w-auto md:h-9" />
        <span className="text-xl font-semibold tracking-tight text-rose-500">Airbnb</span>
      </div>

      <nav className="hidden items-center gap-14 md:flex">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            className={`border-b-2 pb-2 text-sm font-medium transition ${index === 0 ? "border-zinc-900 text-zinc-900" : "border-transparent text-gray-500 hover:text-zinc-900"}`}
            type="button"
          >
            {tab}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-2 md:gap-3">
        <button
          type="button"
          className="hidden rounded-full px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-gray-100 md:block"
        >
          Conviértete en anfitrión
        </button>
        <button type="button" className="hidden rounded-full p-3 text-zinc-700 transition hover:bg-gray-100 md:block">
          <GlobeIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-gray-300 p-2 text-zinc-700 shadow-sm transition hover:shadow-md"
        >
          <MenuIcon className="h-4 w-4" />
          <UserAvatarIcon className="h-5 w-5 text-gray-500" />
        </button>
      </div>
    </div>
  );
};

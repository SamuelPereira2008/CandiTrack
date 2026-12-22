import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

// Regular: ícones minimalistas de contorno
import {
    faHouse,
    faUser,
    faSun,
    faBell,
    faMoon,
} from "@fortawesome/free-regular-svg-icons";

// Solid: ícones complementares
import {
    faMagnifyingGlass,
    faFilter,
    faPlus,
    faEllipsis,
    faChevronLeft,
    faChevronRight,
    faBars,
    faXmark,
    faGear,
    faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";

export const iconMap = {
    // Sidebar
    home: faHouse,
    profile: faUser,
    settings: faSun,
    settingsGear: faGear,

    // Header
    search: faMagnifyingGlass,
    filter: faFilter,
    notifications: faBell,
    themeDark: faMoon,
    themeLight: faSun,
    add: faPlus,

    // Cards
    more: faEllipsis,

    // Calendar
    calendar: faCalendarDays,
    previous: faChevronLeft,
    next: faChevronRight,

    // Interface
    menu: faBars,
    close: faXmark,
} satisfies Record<string, IconDefinition>;

export type AppIconName = keyof typeof iconMap;
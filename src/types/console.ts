
export type Console = {
  name: string;
  slug: string;
  owned: boolean;
}

export interface NavProps {
  navItems: Console[];
  selectedItem: string;
  clickHandler: Function;
}

export interface ConsoleTitleProps {
  console: Console;
  isSelected: boolean;
  clickHandler: Function;
}

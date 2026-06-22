import React from "react"
import { Console, NavProps } from "@/types/console"
import { ConsoleTitle } from "@/components/console"

const Nav: React.FC<NavProps> = ({ navItems, selectedItem, clickHandler }: NavProps) => {
  const navMap: React.ReactNode[] = navItems.map((item: Console) => {
    const isSelected = selectedItem === item.slug;

    return <ConsoleTitle 
      console={item} 
      clickHandler={clickHandler} 
      isSelected={isSelected} 
      key={item.slug} 
    />
  });

  return (
    <nav>
    { navMap }
    </nav>
  )
}

export default Nav

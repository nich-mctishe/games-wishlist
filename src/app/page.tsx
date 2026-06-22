"use client"

import { consoles, games } from "../config/wishlist.json";
import { Game } from "@/types/game";
import Games from "@/components/games";
import Nav from "@/components/nav";
import styles from "./page.module.scss";
import { useEffect, useState } from "react";

export default function Home() {
  const navItems = consoles
  const [selectedConsole, setSelectedConsole] = useState<string>(consoles[0].slug);
  const [selectedGames, setSelectedGames] = useState<Game[]>([]);

  useEffect(() => {
    setSelectedGames(games.filter((game: Game) => game.consoles.includes(selectedConsole)));
  }, [selectedConsole]);

  const clickHandler = (slug: string) => {
    console.log(slug);
    setSelectedConsole(slug);
  }

  return (
    <div className={styles.wrapper}>
      <header>
        <h1>Video Games Wishlist</h1>
      </header>
      <section className={styles.nav}>
        <Nav navItems={navItems} selectedItem={selectedConsole} clickHandler={clickHandler} />
      </section>
      <section className="games">
        <Games games={selectedGames} chosenConsole={selectedConsole} consoles={consoles} />  
      </section>
    </div>
  );
}

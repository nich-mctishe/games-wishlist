import { Game, GameProps } from "@/types/game";
import GameItem from "@/components/game-item";
import styles from "./games.module.scss";

const Games: React.FC<GameProps> = ({ games, chosenConsole, consoles }: GameProps) => {

  return (
    <div className={styles['games--wrapper']}>
      {games.map((game: Game, index: number) => (
        <GameItem key={index} game={game} chosenConsole={chosenConsole} consoles={consoles} />
      ))}
    </div>
  )
}

export default Games;

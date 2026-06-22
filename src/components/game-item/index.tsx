import { GameItemProps } from '@/types/game';
import { Console } from '@/types/console';
import Image from 'next/image';
import styles from './game-item.module.scss';

const tick = '/general/tick.svg';
const cross = '/general/cross.svg';

const GameItem: React.FC<GameItemProps> = ({ game, chosenConsole, consoles }: GameItemProps) => {
  const { name, owned, played, ownedOn } = game;
  const otherConsoles: string[] = game.consoles
    .filter((console: string) => console !== chosenConsole)
    .map((console: string) => consoles.find((gameConsole: Console) => gameConsole.slug === console)?.name || console);
  const ownedOnConsoles: string[] = (ownedOn || [])
    .map((console: string) => consoles.find((gameConsole: Console) => gameConsole.slug === console)?.name || console);
  const ownedImage = owned ? tick : cross;
  const ownedAlt = owned ? 'Owned' : 'Not Owned';
  const playedImage = played ? tick : cross;
  const playedAlt = played ? 'Played' : 'Not Played';

  return (
    <div className={styles['game-item--wrapper']}>
      <h3>{name}</h3>
      <div className={styles['game-item--meta']}>
        <p>Owned <Image src={ownedImage} alt={ownedAlt} width={30} height={30} /></p>
        <p>Played <Image src={playedImage} alt={playedAlt} width={30} height={30} /></p>
      </div>
      <div className={styles['game-item--additional']}>
        {otherConsoles.length > 0 && !owned && (<p>Other Supported Consoles: {otherConsoles.join(', ')}</p>)}
        {owned && ownedOnConsoles.length > 0 && (<p>Owned on: {ownedOnConsoles.join(', ')}</p>)}
      </div>
    </div>
  )
}

export default GameItem;

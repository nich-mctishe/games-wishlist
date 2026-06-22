import { ConsoleTitleProps } from '@/types/console'
import Image from 'next/image'
import styles from './console.module.scss'
import { useState } from 'react'

const imagePath = '/consoles/';

export const ConsoleTitle: React.FC<ConsoleTitleProps> = ({ console, isSelected, clickHandler }: ConsoleTitleProps) => {
  const { name, slug } = console;
  const [imgSrc, setImgSrc] = useState<string>(`${imagePath}${slug}.svg`);

  const handleImageError = (e: any) => {
    setImgSrc(`${imagePath}console.svg`);
  }

  const handleClick = () => {
    clickHandler(slug);
  }

  return (
    <div className={`${styles['console-title--wrapper']} ${isSelected ? styles['console-title--wrapper__selected'] : ''}`} onClick={handleClick}>
      <div className={styles['img--wrapper']}>
        <Image src={imgSrc} alt={name} width={150} height={150} onError={handleImageError} />
      </div>
      <h3>{name}</h3>
    </div>
  )
}

import { Card } from "antd"
import type { FC } from "react"
import type { DirectoryCardProps } from "./types"
import styles from './styles.module.scss'


const DirectoryCard: FC<DirectoryCardProps> = ({children}) => {
    return (
        <Card className={styles['card']} size="small" >
            {children}
        </Card>
    )
}

export default DirectoryCard
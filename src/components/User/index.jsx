import styles from './style.module.css'
import Avatar from "../../../images/avatar-michelle.jpg"
import ShareIcon from '../../../images/icon-share.svg'

export default function User({ data: { name, date } }) {
	return (
		<div className={styles.container}>
			<img className={styles.avatar} src={Avatar} alt='avatar' />
			<div className={styles.info}>
				<p className={styles.name}>{name}</p>
				<p className={styles.date}>{date}</p>
			</div>
			<button className={styles.shareBtn} onClick={()=>alert("You clicked share")}>
				<img className={styles.shareImage} src={ShareIcon} />
			</button>
		</div>
	)
}

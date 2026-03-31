import User from '../User';

import styles from './style.module.css'

import data from './data'
import drawersImg from "../../../images/drawers.jpg";

export default function Container() {
	return (
		<div className={styles.container}>
			<img className={styles.image} src={drawersImg} alt='drawer image' />
			<div className={styles.content}>
				<h2 className={styles.title}>{data.title}</h2>
				<p className={styles.description}>{data.description}</p>
				<User data={{ name: data.name, date: data.date }} />
			</div>
		</div>
	)
}

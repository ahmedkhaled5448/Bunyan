import styles from "./CardStatus.module.css"
function CardStatus({ counter, title, icon }) {
    return (
        <>
            <div className={`d-flex align-items-center gap-5 justify-content-center ${styles.cardStatus}`}>
                <div className={`${styles.icon} d-flex align-items-center justify-content-center `}>
                    {icon}
                </div>
                <div className={`d-flex flex-column gap-2 align-items-center ${styles.info}`}>
                    <span className={styles.counter}>{counter}</span>
                    <span className={styles.title}>{title}</span>
                </div>
            </div>
        </>
    )
}
export default CardStatus;






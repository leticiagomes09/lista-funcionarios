import styles from './CardFuncionario.module.css'



function Card ({ nome, foto, cargo, dataAdmissao }) {

    
    return (
        <>
         <div className={styles.card}>
            <img className={styles["card-image"]} src={foto} alt={nome} />
            <h2 className={styles["card-title"]}>{nome}</h2>
            <p className={styles["card-text"]}>{cargo}</p>
            <p className={styles["card-text"]}>Admissão: {dataAdmissao}</p>
         </div>
        </>
    )
}




export default Card
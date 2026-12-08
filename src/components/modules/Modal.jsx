//styles
import styles from "./Modal.module.css";

function Modal() {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  return (
    <div className={styles.modal}>
      <h3>To Stake Your Furry, Please Connect Your Wallet.</h3>
      <h6>{baseUrl}</h6>
      <p>
        <span className={styles.alert}>i</span>Staking Your Furry Will Reward
        You $Fur Token.
      </p>
      <div className={styles.row}>
        <span>—— / 4567 Staked</span>
        <span>% of totally supply</span>
      </div>
      <button>Connect Wallet</button>
    </div>
  );
}

export default Modal;

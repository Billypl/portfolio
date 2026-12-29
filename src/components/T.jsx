import { useLanguage } from "../context/useLanguage";
import styles from "./T.module.css";
import { Wave } from "./text-effects";

export function T({ tkey }) {
  const { t } = useLanguage();

  return (
    <Wave 
      text={t(tkey)} 
      className={styles.text} />
  );
}
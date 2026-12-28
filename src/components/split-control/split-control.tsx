import styles from "./split-control.module.css";

export function SplitControl({ value, onChange, label, valueText, thumbOnly = false, step = 0.5 }: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  valueText: string;
  thumbOnly?: boolean;
  step?: number;
}) {
  return (
    <>
      <div className={styles.divider} aria-hidden="true" />
      <input
        className={thumbOnly ? `${styles.slider} ${styles.thumbOnly}` : styles.slider}
        type="range"
        min="0"
        max="100"
        step={step}
        value={value}
        aria-label={label}
        aria-valuetext={valueText}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
      />
    </>
  );
}

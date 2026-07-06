import type { DesignEntry } from './registry';
import styles from './DesignSwitcher.module.css';

interface DesignSwitcherProps {
  entries: DesignEntry[];
  activeKey: string;
  onChange: (key: string) => void;
}

export default function DesignSwitcher({ entries, activeKey, onChange }: DesignSwitcherProps) {
  return (
    <div className={styles.switcher}>
      <span className={styles.label}>Design</span>
      <select
        className={styles.select}
        value={activeKey}
        onChange={(e) => onChange(e.target.value)}
      >
        {entries.map((entry) => (
          <option key={entry.key} value={entry.key}>
            {entry.label}
          </option>
        ))}
      </select>
    </div>
  );
}

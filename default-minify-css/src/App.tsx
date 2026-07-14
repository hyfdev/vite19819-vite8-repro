import React from "react";
import styles from "./App.module.css";

export function App() {
  const ref = React.useRef(null);

  React.useEffect(() => {
    console.log("ReplayAnalyze");
  }, []);

  return (
    <div ref={ref} className={styles.child}>
      {"."}
    </div>
  );
}

import styles from "./page-a.module.css";
import "./shared.css";

document.body.className = styles.pageA;
document.body.innerHTML = "<main><h1>Page A</h1><p>This page imports the CSS Module.</p></main>";

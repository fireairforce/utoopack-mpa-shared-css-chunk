import "./shared.css";

const paragraphs = Array.from(
  { length: 80 },
  (_, index) => `<p>Page B scrolling line ${index + 1}</p>`,
).join("");

document.body.innerHTML = `
  <main>
    <h1>Page B</h1>
    <p>This entry never imports page-a.module.css.</p>
    <p>If the bug is present, Page A's global overflow rule still disables scrolling here.</p>
    ${paragraphs}
  </main>
`;

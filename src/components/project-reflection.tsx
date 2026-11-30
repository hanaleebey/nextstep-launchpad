import { Fragment } from "react";
import { reflectionBlocks, type ReflectionRun } from "@/lib/project-reflection";

function ReflectionText({ runs }: { runs: ReflectionRun[] }) {
  return runs.map((run, index) => {
    const text = run.text.split(/(https:\/\/[^\s]+)/g).map((part, partIndex) =>
      part.startsWith("https://") ? <a key={partIndex} className="doc-source-link" href={part} target="_blank" rel="noopener noreferrer">{part}</a> : part,
    );
    const content = run.italic ? <em>{text}</em> : text;
    return <Fragment key={index}>{run.bold ? <strong>{content}</strong> : content}</Fragment>;
  });
}

export function ProjectReflection() {
  return <>
    <aside className="doc-note"><div><strong>Author’s November 2026 reflection</strong><p>This reflection preserves the author’s research, experience and reported outcomes. Its 148 prompts, 129 hours, nine-table snapshot and 17-page report describe that account of the build, not a fresh audit. The current guide lists ten application tables; see <a href="#testing">Testing &amp; evidence</a> for verification boundaries. A working prototype is not evidence of improved academic outcomes.</p><p>Moodle access requires institutional permission and an authorised service-bound token; a student does not necessarily need to be an administrator. Future LTI and syllabus-import ideas below are proposals, not current features.</p></div></aside>
    <nav aria-label="About the Project reflection contents" className="doc-intro-links">
      <a href="#about-1-1">Research</a><a href="#about-1-2">Problem</a><a href="#about-1-3">User design</a><a href="#about-1-4">Goals</a><a href="#about-2-1">Results</a><a href="#about-2-3">Challenges</a><a href="#about-2-4">Limitations</a><a href="#about-2-5">Conclusions</a><a href="#about-2-6">Future work</a><a href="#about-references">References</a>
    </nav>
    {reflectionBlocks.map((block, index) => {
      if (block.type === "heading") return <h3 className="scroll-mt-40" id={block.id} key={block.id}>{block.text}</h3>;
      if (block.type === "paragraph") return <p key={index}><ReflectionText runs={block.runs} /></p>;
      if (block.type === "ordered" || block.type === "unordered") {
        const List = block.type === "ordered" ? "ol" : "ul";
        return <List key={index}>{block.items.map((runs, itemIndex) => <li key={itemIndex}><ReflectionText runs={runs} /></li>)}</List>;
      }
      if (block.type === "table") return <div className="doc-table-scroll" role="region" aria-label={index < 30 ? "Reviewed approaches and their gaps" : "Project goals and success criteria"} tabIndex={0} key={index}><table className="doc-table"><thead><tr>{block.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, column) => column === 0 ? <th scope="row" key={column}>{cell}</th> : <td key={column}>{cell}</td>)}</tr>)}</tbody></table></div>;
      return null;
    })}
  </>;
}
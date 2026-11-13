import { SiReact, SiNextdotjs, SiTypescript } from "react-icons/si";

export default function StackIllustration() {
  return (
    <div className="stack-scene" aria-hidden="true">
      <div className="scene-grid" />
      <span className="scene-coordinate coordinate-top">01 / FRONTEND</span>
      <span className="scene-coordinate coordinate-bottom">DESIGN → DEVELOP → SHIP</span>
      <svg className="circuit-lines" viewBox="0 0 600 560" fill="none">
        <path d="M0 380H120L240 310M600 145H480L380 210M55 100H165L270 160M600 440H440L365 380" />
        <path className="flow-line" d="M0 380H120L240 310M600 145H480L380 210M55 100H165L270 160M600 440H440L365 380" />
        <circle cx="55" cy="100" r="4" /><circle cx="480" cy="145" r="4" /><circle cx="120" cy="380" r="4" /><circle cx="440" cy="440" r="4" />
      </svg>
      <div className="stack-assembly">
        <div className="stack-plate plate-bottom"><div className="plate-grid" /><span className="plate-corner" /><span className="plate-corner corner-two" /></div>
        <div className="stack-plate plate-middle"><div className="plate-grid" /><div className="plate-traces"><i /><i /><i /><i /></div></div>
        <div className="stack-plate plate-top"><div className="plate-grid" /><div className="code-emblem"><span>‹</span><i /><span>›</span></div><span className="plate-corner" /><span className="plate-corner corner-two" /></div>
      </div>
      <div className="tech-node node-react"><SiReact /><span>React.js</span><i /></div>
      <div className="tech-node node-next"><SiNextdotjs /><span>Next.js</span><i /></div>
      <div className="tech-node node-typescript"><SiTypescript /><span>TypeScript</span><i /></div>
      <span className="scene-cross cross-one">+</span><span className="scene-cross cross-two">+</span>
    </div>
  );
}

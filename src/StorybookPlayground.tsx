import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { CheckCircle2, Code2, Copy, RefreshCw, RotateCcw, SlidersHorizontal, Sparkles, Trash2 } from 'lucide-react';
import { GiftSearchWidget, type GiftSearchStatus, type GiftSearchWidgetProps } from './GiftSearchWidget';
import './playground.css';

type Stand={label:string;viewport:number;container:number};
const STANDS:Stand[]=[{label:'Desktop',viewport:1440,container:1200},{label:'Tablet L',viewport:1024,container:960},{label:'Tablet P',viewport:768,container:720},{label:'Mobile L',viewport:480,container:448},{label:'Mobile P Stress',viewport:320,container:288}];
const STATUS:GiftSearchStatus[]=['default','loading','error','retry','fallback'];
const BASE={buttonLabel:'Знайти подарунки',errorTitle:'',helperText:'',answersPreserved:true,retryCount:2,maxRetries:3,retryDelay:2,retryProgress:33,isDisabled:false};
const clock=()=>new Date().toLocaleTimeString('uk-UA',{hour12:false});
export default function StorybookPlayground(){
  const [status,setStatus]=useState<GiftSearchStatus>('error');
  const [props,setProps]=useState(BASE);
  const [stand,setStand]=useState(4);
  const [customWidth,setCustomWidth]=useState<number|null>(null);
  const [logs,setLogs]=useState<string[]>(['Playground готовий до перевірки.']);
  const [shift,setShift]=useState(false);
  const [demoRun,setDemoRun]=useState(false);
  const scrollBox=useRef<HTMLDivElement>(null);
  const active=STANDS[stand];
  const width=customWidth??active.container;
  const log=(message:string)=>setLogs(old=>[`${clock()} · ${message}`,...old].slice(0,40));
  const changeStatus=(next:GiftSearchStatus)=>{setStatus(next);log(`Controls.status = "${next}"`)};
  const adjust=<K extends keyof typeof BASE>(key:K,value:(typeof BASE)[K])=>{setProps(old=>({...old,[key]:value}));log(`Controls.${key} = ${JSON.stringify(value)}`)};
  const tokenStyle=useMemo(()=>shift?{'--primitive-color-blue-500':'#D25A9B'} as CSSProperties:{},[shift]);
  useEffect(()=>{scrollBox.current?.scrollTo({left:0,behavior:'smooth'})},[width]);
  const handlers:Pick<GiftSearchWidgetProps,'onSearch'|'onRetry'|'onBack'|'onStatusChange'>={
    onSearch:()=>{log('onSearch()');if(demoRun)setStatus('loading')},
    onRetry:()=>{log('onRetry()');if(demoRun)setStatus('retry')},
    onBack:()=>{log('onBack()');if(demoRun)setStatus('default')},
    onStatusChange:next=>log(`onStatusChange("${next}")`)
  };
  const copy=()=>{const output=`<GiftSearchWidget status="${status}" buttonLabel=${JSON.stringify(props.buttonLabel)} retryCount={${props.retryCount}} maxRetries={${props.maxRetries}} retryDelay={${props.retryDelay}} retryProgress={${props.retryProgress}} answersPreserved={${props.answersPreserved}} isDisabled={${props.isDisabled}} onSearch={onSearch} onRetry={onRetry} onBack={onBack} />`;void navigator.clipboard?.writeText(output);log('Скопійовано JSX-приклад')};
  return <main className="playground-shell" style={tokenStyle}>
    <header className="topbar"><div className="brand-mark"><Sparkles size={22}/></div><div><div className="eyebrow">GIFT FINDER / DESIGN ENGINEERING / LAB 21</div><h1>GiftSearchWidget <span>Playground</span></h1><p>Інтерактивна вітрина компонента · Design-to-Code Contract v1.0</p></div><div className="topright"><span className="status-ok"><CheckCircle2 size={15}/> Dev-Ready</span></div></header>
    <div className="workspace"><section className="leftpane">
      <div className="toolbar-header"><div><h2>Canvas</h2><p>Живий React-компонент із токенами із Завдання 1</p></div><button className="utility-button" onClick={copy} type="button"><Copy size={15}/> Copy JSX</button></div>
      <div className="stand-bar" aria-label="Контроль ширини контейнера">{STANDS.map((s,i)=><button type="button" key={s.viewport} className={stand===i&&customWidth===null?'stand active':'stand'} onClick={()=>{setStand(i);setCustomWidth(null);log(`Viewport ${s.viewport}px → Container ${s.container}px`)}}>{s.label}<span>{s.container}px</span></button>)}</div>
      <div className="canvas-scroll" ref={scrollBox}><div className="canvas-inner"><div className="measurement"><span>{customWidth===null?`${active.viewport}px viewport`:'Manual container'}</span><strong>{width}px content container</strong></div><div className="canvas-stage" style={{width:`${width}px`}}><div className="component-holder"><GiftSearchWidget {...props} status={status} {...handlers}/></div></div><div className="canvas-hint">Canvas прокручується горизонтально, якщо обраний контейнер ширший за область перегляду. Це не overflow компонента.</div></div></div>
      <div className="canvas-footer"><label htmlFor="customWidth">Ширина контейнера: <strong>{width}px</strong></label><input id="customWidth" type="range" min="288" max="1200" value={width} onChange={e=>setCustomWidth(Number(e.target.value))}/><button type="button" onClick={()=>{setCustomWidth(null);log('Повернення до стандартної ширини')}} className="icon-button" aria-label="Скинути довільну ширину"><RotateCcw size={16}/></button></div>
      <div className="qa-notes"><strong>QA підказка</strong><span>Перевір 288px, уведи 80+ символів у helperText, натисни Tab, а потім зміни токен Primary — градієнт повинен оновитися.</span></div>
      <section className="actions" aria-label="Actions Log"><div className="actions-header"><h2><Code2 size={17}/> Actions Log <span>{logs.length}</span></h2><button type="button" onClick={()=>setLogs([])} className="utility-button"><Trash2 size={15}/> Очистити</button></div><div className="log-list" aria-live="polite">{logs.length?logs.map((line,i)=><div className="log-entry" key={`${line}-${i}`}>{line}</div>):<div className="log-entry muted">Події відсутні</div>}</div></section>
    </section><aside className="controls-pane"><div className="controls-title"><SlidersHorizontal size={18}/><div><h2>Controls</h2><p>Змінюй React Props наживо</p></div></div>
      <div className="controls-content"><label className="field">status<select value={status} onChange={e=>changeStatus(e.target.value as GiftSearchStatus)}>{STATUS.map(s=><option key={s} value={s}>{s}</option>)}</select></label>
        <div className="field"><span>Швидкі стани</span><div className="status-chips">{STATUS.map(s=><button type="button" key={s} aria-pressed={status===s} className={status===s?'active':''} onClick={()=>changeStatus(s)}>{s}</button>)}</div></div>
        <label className="field">buttonLabel<input value={props.buttonLabel} onChange={e=>adjust('buttonLabel',e.target.value)} /></label>
        <label className="field">errorTitle<input placeholder="Автоматичний заголовок" value={props.errorTitle} onChange={e=>adjust('errorTitle',e.target.value)} /></label>
        <label className="field">helperText<textarea rows={3} placeholder="Автоматичний текст, якщо поле порожнє" value={props.helperText} onChange={e=>adjust('helperText',e.target.value)} /></label>
        <div className="field-grid"><label className="field">retryCount<input type="number" min={1} max={99} value={props.retryCount} onChange={e=>adjust('retryCount',Number(e.target.value))}/></label><label className="field">maxRetries<input type="number" min={1} max={99} value={props.maxRetries} onChange={e=>adjust('maxRetries',Number(e.target.value))}/></label><label className="field">retryDelay (s)<input type="number" min={0} value={props.retryDelay} onChange={e=>adjust('retryDelay',Number(e.target.value))}/></label><label className="field">retryProgress (%)<input type="number" min={0} max={100} value={props.retryProgress} onChange={e=>adjust('retryProgress',Number(e.target.value))}/></label></div>
        <label className="checkrow"><input type="checkbox" checked={props.answersPreserved} onChange={e=>adjust('answersPreserved',e.target.checked)}/> answersPreserved</label>
        <label className="checkrow"><input type="checkbox" checked={props.isDisabled} onChange={e=>adjust('isDisabled',e.target.checked)}/> isDisabled</label>
        <label className="checkrow"><input type="checkbox" checked={demoRun} onChange={e=>setDemoRun(e.target.checked)}/> Demo transitions (callback → state)</label>
        <div className="section-title">Token cascade</div><p className="control-caption">Перемикач змінює лише primitive.blue.500. Залежні semantic/component токени оновлюють CTA.</p><button type="button" className="token-button" onClick={()=>{setShift(v=>!v);log('Primitive color token переключено')}}><span className="token-dot"/>{shift?'Повернути Primary (#4D83FF)':'Змінити Primary (на рожевий)'}</button>
        <button type="button" className="reset-button" onClick={()=>{setProps(BASE);setStatus('error');setShift(false);setCustomWidth(null);setDemoRun(false);log('Controls скинуто')}}><RefreshCw size={15}/> Скинути все</button>
      </div>
    </aside></div><footer className="page-footer">Gift Finder · ЛР №21 · Завдання 3 · Primitive → Semantic → Component → UI</footer>
  </main>
}

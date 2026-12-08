import type { CSSProperties } from 'react';
import { AlertTriangle, ArrowLeft, Check, LoaderCircle, Sparkles } from 'lucide-react';

export type GiftSearchStatus = 'default' | 'loading' | 'error' | 'retry' | 'fallback';
export interface GiftSearchWidgetProps {
  /** The externally controlled current widget status. */
  status: GiftSearchStatus;
  /** Primary action caption. */
  buttonLabel?: string;
  /** Human-readable error heading. */
  errorTitle?: string;
  /** Secondary status/error message. */
  helperText?: string;
  /** Whether quiz answers were retained after a failure. */
  answersPreserved?: boolean;
  /** One-based attempt index, normalized to >=1. */
  retryCount?: number;
  /** Total retry attempts, normalized to >=1. */
  maxRetries?: number;
  /** Delay in seconds, normalized to >=0. */
  retryDelay?: number;
  /** Retry progress, clamped between 0 and 100. */
  retryProgress?: number;
  /** Disables interactive controls. */
  isDisabled?: boolean;
  /** Request to start gift search; actual network call is controlled by parent. */
  onSearch: () => void;
  /** Request another attempt after an error. */
  onRetry: () => void;
  /** Request navigation to quiz with answers retained. */
  onBack: () => void;
  /** Optional notification of a requested next state. */
  onStatusChange?: (status: GiftSearchStatus) => void;
}

/** Pure, externally controlled UI. It never creates network requests or internal timers. */
export function GiftSearchWidget({status,buttonLabel='Знайти подарунки',errorTitle,helperText,answersPreserved=true,retryCount=2,maxRetries=3,retryDelay=2,retryProgress=33,isDisabled=false,onSearch,onRetry,onBack,onStatusChange}:GiftSearchWidgetProps){
  const attempt=Math.max(1,Math.trunc(Number.isFinite(retryCount)?retryCount:1));
  const total=Math.max(1,Math.trunc(Number.isFinite(maxRetries)?maxRetries:1));
  const delay=Math.max(0,Math.trunc(Number.isFinite(retryDelay)?retryDelay:0));
  const progress=Math.max(0,Math.min(100,Number.isFinite(retryProgress)?retryProgress:0));
  const isBusy=status==='loading'||status==='retry';
  const isFinal=status==='fallback'||attempt>total;
  const showAlert=status==='error'||isFinal;
  const headline=errorTitle || (isFinal?'Не вдалося завантажити подарунки':'Не вдалося підключитися');
  const description=helperText || (isFinal?'Ми не змогли відновити з’єднання. Твої відповіді збережено.':'З’єднання тимчасово перервано. Спробуємо ще раз.');
  const searchDisabled=isDisabled||isBusy||isFinal;
  const requestSearch=()=>{if(searchDisabled)return;onSearch();onStatusChange?.('loading')};
  const requestRetry=()=>{if(isDisabled||isBusy||isFinal)return;onRetry();onStatusChange?.('retry')};
  const requestBack=()=>{if(isDisabled)return;onBack();onStatusChange?.('default')};
  return <section aria-label="Пошук подарунків" className="gift-widget" data-status={status}>
    <button className="gift-cta" type="button" onClick={requestSearch} disabled={searchDisabled}>
      {isBusy?<LoaderCircle size={16} className="animate-spin" aria-hidden="true"/>:null}
      <span className="min-w-0 break-words">{status==='loading'?'Шукаємо подарунки...':buttonLabel}</span>
      {status==='default'?<Sparkles size={15} aria-hidden="true"/>:null}
    </button>
    {status==='loading'&&<div className="loading-details" role="status" aria-live="polite">Підбираємо найкращі варіанти для тебе</div>}
    {showAlert&&<div className="gift-alert" role="alert">
      <div className="alert-heading"><AlertTriangle size={17} aria-hidden="true"/><strong className="min-w-0 break-words">{headline}</strong></div>
      <p className="break-words">{description}</p>
    </div>}
    {status==='error'&&!isFinal&&<button type="button" className="text-action" onClick={requestRetry} disabled={isDisabled}>Спробувати ще раз</button>}
    {status==='retry'&&!isFinal&&<div className="retry-panel" role="status" aria-label="Очікування повторної спроби">
      <strong>Повторна спроба через {delay} с...</strong>
      <div className="progress" role="progressbar" aria-label="Прогрес очікування" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} style={{'--retry-progress':`${progress}%`} as CSSProperties}><span/></div>
      <p>Спроба {attempt} із {total}</p>
    </div>}
    {isFinal&&<button type="button" className="gift-secondary" onClick={requestBack} disabled={isDisabled}><ArrowLeft size={16} aria-hidden="true"/>Повернутися до квізу</button>}
    {(status==='error'||status==='retry'||isFinal)&&answersPreserved&&<div className="preserved"><Check size={15} aria-hidden="true"/>Твої відповіді збережено</div>}
  </section>
}

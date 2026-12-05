/** Four thin corner marks, like registration marks on an optical bench. Parent must be `relative`. */
export default function CornerTicks({ className = "" }: { className?: string }) {
  const tick = "absolute h-3 w-3 border-nexr-muted/70";
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className={`${tick} left-0 top-0 border-l border-t`} />
      <span className={`${tick} right-0 top-0 border-r border-t`} />
      <span className={`${tick} bottom-0 left-0 border-b border-l`} />
      <span className={`${tick} bottom-0 right-0 border-b border-r`} />
    </span>
  );
}

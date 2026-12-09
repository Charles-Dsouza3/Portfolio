export default function SheetDivider({
  num,
  title,
  scale,
}: {
  num: string;
  title: string;
  scale: string;
}) {
  return (
    <div className="sheet-divider">
      <span className="sheet-num">{num}</span>
      <span className="sheet-title">{title}</span>
      <span className="sheet-rule" />
      <span className="sheet-scale">{scale}</span>
    </div>
  );
}

export function SectionHeader({firstText, secondText, id}: { firstText: string; secondText: string, id?: string }) {
  return <div className="flex flex-col w-full gap-4" id={id}>
    <div className="flex flex-row justify-between">
      <span className="text-sm font-display text-zinc-500 tracking-widest">{firstText}</span>
      <span className="font-display text-zinc-400">{secondText}</span>
    </div>
    <hr/>
  </div>
}

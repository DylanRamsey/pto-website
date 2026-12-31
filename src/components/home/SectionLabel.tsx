export function SectionLabel({ children, as: Tag = 'h2' }: { children: React.ReactNode; as?: 'h2' | 'h3' }) {
  return <Tag className="mb-3 text-[18px] font-semibold text-pto-slate lg:text-[22px]">{children}</Tag>
}

// (괄호) 폴더 = 라우트 그룹: 주소에는 안 나오고 레이아웃만 묶음
export default function TopBadgeLayout({ children }: LayoutProps<"/">) {
  return (
    <div>
      <p className="bg-sky-800 text-center text-xs py-2 rounded m-2">🌄 Lorem Picsum 🏞️</p>
      {children}
    </div>
  );
}
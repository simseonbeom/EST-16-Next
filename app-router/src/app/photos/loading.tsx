// page.tsx의 사진 목록(2열 그리드, 3:2 이미지 + 작가명)과 같은 모양의 스켈레톤
export default function Loading() {
  return (
    <ul className="grid grid-cols-2 gap-4 p-4" aria-busy="true" aria-label="사진을 불러오는 중">
      {Array.from({ length: 10 }, (_, i) => (
        <li key={i} className="mb-4 animate-pulse">
          <div className="aspect-[3/2] w-full rounded bg-gray-200 dark:bg-gray-800" />
          <div className="mt-1 h-5 w-1/2 rounded bg-gray-200 dark:bg-gray-800" />
        </li>
      ))}
    </ul>
  )
}

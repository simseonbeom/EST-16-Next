// page.tsx의 상세 화면(제목 2줄, 이미지, 작가명, URL)과 같은 모양의 스켈레톤
function loading() {
  return (
    <div className="flex p-4 flex-col animate-pulse" aria-busy="true" aria-label="사진을 불러오는 중">
      <h2>👀 작품 자세히 보기 📷</h2>
      <div className="my-1 h-5 w-32 rounded bg-gray-200 dark:bg-gray-800" />
      <div className="aspect-[3/2] w-full rounded bg-gray-200 dark:bg-gray-800" />
      <div className="my-1 h-5 w-48 rounded bg-gray-200 dark:bg-gray-800" />
      <div className="my-1 h-5 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
    </div>
  )
}
export default loading

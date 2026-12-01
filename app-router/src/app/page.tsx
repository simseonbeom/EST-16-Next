
import type { Metadata } from "next"


export const metadata:Metadata = {
  title: 'VISTA | Main'
}


function Page() {

  
  return (
    <div className="pb-10">
      <h1 className="text-center p-10">
        <strong className="text-3xl">VISTA에서</strong>
        <span className="block">다양한 작가들의</span>
        <span>사진들을 만나보세요.</span>
      </h1>
    </div>
  )
}
export default Page
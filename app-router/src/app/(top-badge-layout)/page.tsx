import { getRandomPhotos } from "@/utils/photos"
import type { Metadata } from "next"
import PhotoList from "./PhotoList"
import { refreshHomePhotos } from "@/actions/refreshHomePhotos"

export const metadata:Metadata = {
  title: 'VISTA | Main'
}

async function Page() {

  const data = await getRandomPhotos()

  return (
    <div className="pb-10">
      <h1 className="text-center p-10">
        <strong className="text-3xl">VISTA에서</strong>
        <span className="block">다양한 작가들의</span>
        <span>사진들을 만나보세요.</span>
      </h1>
      {/* server action */}
      <form action={refreshHomePhotos} className="text-center mb-5">
        <button type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer"
        >🔄 새로운 사진 받기 </button>
      </form>

      <PhotoList photos={data} />
    </div>
  )
}
export default Page

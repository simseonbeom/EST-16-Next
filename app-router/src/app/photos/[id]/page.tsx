
import { fetchPhotoById } from '@/utils/photos';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';

/* 
  해당 id만 데이터 패치해서 가져와 랜더링 
  
  1. jsx 구문 작성
  2. 라우터의 parameter 가져오기 (매개변수 확인)
  3. 데이터 캐시 방식 설정하기 (cache, stream, block)
  4. stream으로 스켈레톤 ui 구성하기
*/


export async function generateMetadata({params}:PageProps<'/photos/[id]'>):Promise<Metadata> {
  const { id } = await params; // params는 Promise이기 때문에 await으로 열거 
  const data = await fetchPhotoById(id);
  if(!data) return { title: 'VISTA | 404'  }
  
  return {
    title: `VISTA | ${data.author}`,
    openGraph: { title: data.author, description: `Photo by ${data.author}` ,images: [data.download_url]}
  }
}


export function generateStaticParams(){
  return [{id:'40'},{id:'41'},{id:'42'}]
}



async function page({params}: PageProps<'/photos/[id]'> ) {
  
  const { id } = await params; // params는 Promise이기 때문에 await으로 열거 
  const data = await fetchPhotoById(id)

  if(!data) return notFound();

  return (
    <div className="flex p-4 flex-col">
      <h2>👀 작품 자세히 보기 📷</h2>
      <h3>Image Id : {data.id}</h3>
      <Image
        sizes='100vw'
        preload
        src={data.download_url}
        alt={data.author}
        width={data.width}
        height={data.height}
        className="w-full h-auto"
      />
      <h3>Photo by : {data.author}</h3>
      <p>
        Image URL : <a href={data.url}>{data.url}</a>
      </p>
    </div>
  )
}
export default page
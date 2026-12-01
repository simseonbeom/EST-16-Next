import { Photo } from "@/types/photo";
import { cacheLife } from "next/cache";


const BASE = 'https://picsum.photos'

// 포토 리스트 가져오기 
// next16+ cache component

// cache   'use cache' 데이터를 저장해두고 동일 요청이 왔을 때 저장된 데이터를 보여줌.   getStaticProps + revalidate
// stream  틀은 미리 만들어 놓고, 데이터 부분은 요청을 받아서 흘려보냄                  getServerSideProps + 로딩 표시
// block   데이터 다 받을 때까지 기다렸다가 한 번에                                getServerSideProps (진정한 상남자식)

export async function fetchPhotos ():Promise<Photo[]> {
  'use cache'
  // cacheLife({revalidate:60});
  cacheLife('hours');

  const res = await fetch(`${BASE}/v2/list?page=5&limit=10`);
  if(!res.ok) throw new Error(`photos fetch fail: ${res.status}`);
  return res.json();
}


export async function fetchPhotoById (id:string):Promise<Photo | null>{
   const res = await fetch(`${BASE}/id/${id}/info`);
  if(res.status === 404) return null;
  if(!res.ok) throw new Error(`photos fetch fail: ${res.status}`);
  return res.json();
}


export async function getRandomPhotos(count = 10):Promise<string[]>{
  return Promise.all(
    Array.from({length:count}, () => fetch(`${BASE}/400/300`).then((res)=>res.url))
  )
}


 






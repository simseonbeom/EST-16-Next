import { Photo } from "@/types/photo";
import { useGSAP } from "@gsap/react";
import { cacheLife, cacheTag } from "next/cache";


const BASE = 'https://picsum.photos'

// 포토 리스트 가져오기 
// next16+ cache component

// cache   'use cache' 데이터를 저장해두고 동일 요청이 왔을 때 저장된 데이터를 보여줌.   getStaticProps + revalidate
// stream  틀은 미리 만들어 놓고, 데이터 부분은 요청을 받아서 흘려보냄                  getServerSideProps + 로딩 표시
// block   데이터 다 받을 때까지 기다렸다가 한 번에                                getServerSideProps (진정한 상남자식)

export async function fetchPhotos ():Promise<Photo[]> {
  // 'use cache'
  // cacheLife({revalidate:60});
  // cacheLife('hours');

  const res = await fetch(`${BASE}/v2/list?page=5&limit=10`);
  if(!res.ok) throw new Error(`photos fetch fail: ${res.status}`);
  return res.json();
}



export async function fetchPhotoById (id:string):Promise<Photo | null>{
  'use cache'
  cacheLife('days');
  
  const res = await fetch(`${BASE}/id/${id}/info`);
  if(res.status === 404) return null;
  if(!res.ok) throw new Error(`photos fetch fail: ${res.status}`);
  return res.json();
}

// App router의 서버 컴포넌트는 한 번 그리는 동안 같은 주소의 fetch를 한 번으로 합칩니다.
// 요청 중복제거 (abort), 레이아웃과 페이지에서 같은 데이터를 부를 때 요청을 아끼기 위해 

export async function getRandomPhotos(count = 10):Promise<string[]>{
  'use cache'
  cacheLife({revalidate: 10 });
  cacheTag('home-photos') // 버튼으로 지금 바로 갱신할 때 쓸 이름표 


  return Promise.all(
    // Array.from({ length: count }, () => fetch(`${BASE}/400/300`).then((res) => res.url)),
    Array.from({ length: count }, (_, i) =>
      fetch(`${BASE}/400/300?random=${i}`).then((res) => res.url),
    ),
  )
}


 






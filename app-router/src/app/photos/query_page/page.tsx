'use client'

// 클라이언트단에서 데이터 패치 이후 데이터 캐싱 ???? 

import { Photo } from "@/types/photo";
import { useSuspenseQuery } from "@tanstack/react-query";
import Link from "next/link";
import Image from "next/image";

async function getPhotos(): Promise<Photo[]> {
  const res = await fetch("https://picsum.photos/v2/list?page=5&limit=10");
  if (!res.ok) throw new Error("사진 목록을 불러오지 못했습니다.");
  return res.json();
}

function Page() {

  const { data } = useSuspenseQuery({
    queryKey:['photos'],    // 캐시 이름표 === cacheTag
    queryFn: getPhotos,    // 데이터 받는 함수 (fetch, axios)
    staleTime: 3000,       // ms
    refetchOnMount: true,   // true가 기본값
    refetchOnWindowFocus: true, // true가 기본값
    refetchInterval: 1000 * 6, // 6초마다 1번씩 
    gcTime: 1000 * 5  // 화면 떠나고 5초 뒤 데이터 삭제 
  })


  return (
    <ul className="grid grid-cols-2 gap-4 p-4">
      {data.map((p) => (
        <li key={p.id} className="mb-4">
          <Link href={`/photos/query_page/${p.id}`}>
            <Image src={p.download_url} alt={p.author} width={300} height={200} sizes="50vw" className="w-full h-auto" />
          </Link>
          <span className="block truncate">작가 : {p.author}</span>
        </li>
      ))}
    </ul>
  )
}
export default Page
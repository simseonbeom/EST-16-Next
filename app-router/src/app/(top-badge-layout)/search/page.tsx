import type { Metadata } from "next"
import { fetchPhotos } from "@/utils/photos";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import Form from "next/form";
// Image, Form은 직접 import 해줘야함 

export const metadata:Metadata = {
  title: 'VISTA | Search'
}

async function SearchResult ({searchParams}: Pick<PageProps<'/search'>,'searchParams'>) {
  const { q:raw } = await searchParams; // Promise 
  const q = typeof raw === 'string' ? raw.trim() : '';

  const list = await fetchPhotos();
  const result = q ? list.filter((p)=> p.author.toLowerCase().includes(q.toLowerCase())) : []

  return (
   <>
      <Form action={'/search'} className="border border-gray-600 p-2 m-4 rounded flex justify-center">
        <label htmlFor="search" className="sr-only">작가 이름</label>
        <input
          type="search"
          id="search"
          className="border border-red-400 rounded indent-2"
          name="q"
          defaultValue={q}
        />
        <button type="submit" className="bg-blue-500 px-2 py-1 ml-2 rounded text-white">검색</button>
      </Form>
     <div className="px-4">
      {
        q && (
          <p>
            <b>{q}</b> 검색 결과 : {result.length}건
          </p>
        )
      }
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
        {
          result.map((p)=>(
            <li key={p.id} className="bg-black">
              <Link href={`/photos/${p.id}`} aria-label={`Go To Photo ${p.id}`}>
                <Image 
                  src={p.download_url}
                  alt={p.author}
                  width={400}
                  height={300}
                  className="w-full h-auto"
                />
              </Link>
              <span className="block px-2 py-1 text-white/90 truncate">Photo by {p.author}</span>
            </li>
          ))
        }
      </ul>
    </div>
   </>

  )
}




function page({searchParams}: PageProps<'/search'>) {
  return (
    <>
      <Suspense fallback={ <p className="p-4">검색 중....</p>}>
        <SearchResult searchParams={searchParams}/>
      </Suspense>
    </>
  )
}
export default page
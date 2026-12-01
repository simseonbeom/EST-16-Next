import { Photo } from "@/types/photo";
import { fetchPhotos } from "@/utils/photos";
import type { GetServerSideProps, GetStaticProps, InferGetServerSidePropsType, InferGetStaticPropsType } from "next";
import Head from "next/head"
import Link from "next/link";
import Image from "next/image";
import Form from "next/form";
import { useRouter } from "next/router"
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { NextPageWithLayout } from "../_app";
import SubLayout from "@/components/SubLayout";



// export const getServerSideProps:GetServerSideProps<{q:string; result: Photo[]}> = async({query}) => {
  
//   const q = typeof query.q === 'string' ? query.q.trim() : '';
  
//   if(!q) return { props: {q, result:[]}}
  
//   const list = await fetchPhotos();
//   const result = list.filter((p)=> p.author.toLowerCase().includes(q.toLowerCase()));
  
//   return { props: { q, result }}
  
// }

export const getStaticProps = async () => {
  const list = await fetchPhotos();

  return {
    props: { list },
    revalidate: 600 // ISR (Incremental(점진적) Static(정적인) Regeneration(재생성))
  }
  
}

// function Page({q, result}: InferGetServerSidePropsType<typeof getServerSideProps>) {
// function Page({ list }:InferGetStaticPropsType<typeof getStaticProps>) {

type Props = InferGetStaticPropsType<typeof getStaticProps>

const Page:NextPageWithLayout<Props> = ({ list }) => {

  // q값 어떻게 얻음? useSearchParams 사용하면 됨
  const searchParams = useSearchParams();
  const q = searchParams?.get('q')?.trim() ?? ""

  // 클라이언트에서 필터링 어떻게함? array.filter 사용하면 됨
  const result = q ? list.filter((p)=> p.author.toLowerCase().includes(q.toLowerCase())) : []

  return (
    <>
      <Head>
        <title>VISTA | Search</title>
      </Head>
      <div>
        <Form action="/search" className="border border-gray-600 p-2 m-4 rounded flex justify-center">
          <label htmlFor="search" className="sr-only">
            작가 이름
          </label>
          <input type="search" id="search"
            name="q"
            key={q}
            defaultValue={q}
            className="border border-amber-50 rounded indent-2"
          />
          <button type="submit" className="bg-blue-500 px-2 py-0.5 ml-2 rounded text-white">검색</button>
        </Form>
        <div className="px-4">
          {q && (
              <p className="mt-6 text-sm">
                <b>{q}</b> 검색 결과 : {result.length}건
              </p>
            )}
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {result.map((p)=>(
                <li key={p.id} className="bg-black">
                  <Link href={`/photos/${p.id}`} aria-label={`Go To Photo ${p.id}`}>
                    <Image 
                      src={p.download_url}
                      alt={p.author}
                      width={400}
                      height={300}
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="w-full h-auto"
                    />
                  </Link>
                  <span>Photo By {p.author}</span>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </>
  )
}


Page.getLayout = (page) => <SubLayout>{ page }</SubLayout>

export default Page









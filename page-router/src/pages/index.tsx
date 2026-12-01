import { getRandomPhotos } from "@/utils/photos";
import { InferGetStaticPropsType } from "next";
import Head from "next/head";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { NextPageWithLayout } from "./_app";
import SubLayout from "@/components/SubLayout";
 
gsap.registerPlugin(useGSAP, ScrollTrigger);

export const getStaticProps = async () => {
  const data = await getRandomPhotos();

  return {
    props: { data },
    revalidate: 10 // 10초가 지나면 다음 요청 때 뒤에서 새로 만듦 (ISR)
  }
}


// 이런 기능은 React(SPA)에는 없어요 react는 데이터를 항상 브라우저가 그때그때 받아오기 때문에
// Next는 HTML을 미리 만들어두고, 가끔 새로 만든다 

type Props = InferGetStaticPropsType<typeof getStaticProps>

// export default function Home({data}:InferGetStaticPropsType<typeof getStaticProps>) {

const Home:NextPageWithLayout<Props> = ({data}) => {
  const listRef = useRef<HTMLUListElement>(null);

  useGSAP(()=>{
    gsap.utils.toArray<HTMLElement>('.photo-item').forEach((el)=>{
      gsap.from(el,{
        opacity:0,
        y:30,
        duration:0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      })
    })
  },{scope: listRef})

  return (
    <>
      <Head>
        <title>VISTA | Main</title>
      </Head>
      <div className="pb-10">
        <h1 className="text-center p-10">
          <strong className="text-3xl">VISTA 에서</strong>
          <span className="block">다양한 작가들의</span>
          <span>사진들을 만나보세요</span>
        </h1>
        <ul ref={listRef} className="flex flex-col gap-20 p-3 items-center">
          {
            data.map((url,i)=>(
              <li key={url + i} className="photo-item">
                <Image src={url} alt='' width={400} height={300} loading={i === 2 ? 'eager': 'lazy'}/>
              </li>
            ))
          }
        </ul>
      </div>
    </>
  );
}


Home.getLayout = (page) =>  <SubLayout>{ page } </SubLayout>

export default Home
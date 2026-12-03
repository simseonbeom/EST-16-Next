'use client'

import { useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface PhotoListProps {
  photos: string[]
}

function PhotoList({ photos }: PhotoListProps) {

  const listRef = useRef<HTMLUListElement>(null)

  useGSAP(() => {
    const items = gsap.utils.toArray<HTMLLIElement>('.photo-item')

    items.forEach((item) => {
      gsap.from(item, {
        opacity: 0,
        y: 80,
        scale: 0.95,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })
    })
  }, { scope: listRef, dependencies: [photos] })

  return (
    <ul ref={listRef} className="flex flex-col gap-20 p-3 items-center">
      {
        photos.map((url, i)=>(
          <li key={url + i} className="photo-item">
            <Image
              src={url}
              alt="여러분들은 꼭 쓰세요"
              width={400}
              height={300}
              loading={ i < 3 ? 'eager' : 'lazy'}
              onLoad={() => ScrollTrigger.refresh()}
            />
          </li>
        ))
      }
    </ul>
  )
}

export default PhotoList

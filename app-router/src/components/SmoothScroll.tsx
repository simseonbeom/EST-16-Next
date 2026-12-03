'use client'

import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollSmoother } from "gsap/ScrollSmoother"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother)

function SmoothScroll({ children }: { children: React.ReactNode }) {

  const wrapperRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    ScrollSmoother.create({
      // ── 대상 요소 ──
      wrapper: wrapperRef.current, // 화면에 고정되는 바깥 래퍼 (overflow: hidden 처리됨)
      content: contentRef.current, // 실제로 transform으로 움직이는 콘텐츠 영역

      // ── 부드러움 ──
      smooth: 1.2,      // 실제 스크롤 위치를 따라잡는 데 걸리는 시간(초). 클수록 더 미끄러짐, true면 0.8
      smoothTouch: 0.1, // 터치 기기에서의 smooth 값. false(기본)면 터치 기기에선 smoothing 끔
      ease: "expo",     // 따라잡을 때의 이징 곡선 (기본 "expo"). 예: "power2", "sine.out"
      speed: 1,         // 전체 스크롤 속도 배율. 2면 휠 한 번에 두 배로 이동

      // ── 패럴랙스 효과 ──
      effects: true,         // data-speed, data-lag 속성 사용 가능. 선택자/요소를 넣으면 그 요소들만 적용
      effectsPrefix: "data-", // 효과 속성 접두사. "data-smooth-"로 바꾸면 data-smooth-speed 처럼 사용
      effectsPadding: 0,     // 효과가 시작/끝나는 범위를 화면 밖으로 몇 px 늘릴지 (끊김 방지용)

      // ── 동작 보정 ──
      normalizeScroll: false,  // true면 스크롤을 JS로 가로채서 모바일 주소창 출렁임·iOS 바운스 등을 방지
      ignoreMobileResize: true, // 모바일 주소창이 나타나고 사라질 때 생기는 resize 이벤트를 무시 (기본 true)
      autoResize: true,         // 콘텐츠 크기가 바뀌면 스크롤 가능한 높이를 자동으로 다시 계산

      // ── 콜백 ──
      // onUpdate: (self) => console.log(self.progress), // 스크롤 위치가 바뀔 때마다 호출 (progress: 0~1)
      // onStop: (self) => console.log("멈춤"),          // smoothing 이동이 끝나 멈췄을 때 호출
      // onFocusIn: (self, e) => false,                  // 요소에 포커스될 때 호출. false 반환 시 해당 요소로 자동 스크롤 안 함
    })
  }, { scope: wrapperRef })

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content" ref={contentRef} className="min-h-screen flex flex-col">
        {children}
      </div>
    </div>
  )
}

export default SmoothScroll

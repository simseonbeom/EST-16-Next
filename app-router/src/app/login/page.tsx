import type { Metadata } from "next"
import Link from "next/link"


export const metadata:Metadata = {
  title: 'VISTA | Login'
}


function Page() {
  return (
    <>
      <div className="text-center">
        <h2 className="text-3xl text-center p-10">로그인</h2>
        <div>로그인 페이지 입니다</div>
        <Link href='/register' className="text-blue-500 underline mt-5 block">회원가입 하기</Link>
      </div>
    </>
  )
}
export default Page







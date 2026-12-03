"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type SignUpState = { message: string } | null;

export async function createUser(_prev: SignUpState, formData: FormData): Promise<SignUpState> {
  const email = (formData.get("email") ?? "").toString().trim();
  const password = (formData.get("password") ?? "").toString();

  if (!email || !password) {
    return { message: "이메일과 비밀번호를 입력해주세요." };
  }

  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    return { message: "회원가입 요청이 실패했습니다." };
  }

  const user:{id:number} = await res.json();
  const cookieStore = await cookies();

  // cookieStore.set(이름, 값, 옵션)
  // 서버 액션/라우트 핸들러 안에서만 쿠키를 쓸 수 있다. (서버 컴포넌트 렌더링 중에는 읽기만 가능)
  // 응답 헤더에 Set-Cookie 로 실려 브라우저에 저장된다.
  cookieStore.set('access_token',`demo-access-${user.id}`,{
    // httpOnly: true → 브라우저 JS(document.cookie)에서 읽거나 쓸 수 없다.
    //   XSS 공격으로 스크립트가 주입되어도 토큰을 훔쳐갈 수 없게 막는 핵심 옵션.
    //   요청 시 브라우저가 자동으로 실어 보내므로 서버에서는 정상적으로 읽을 수 있다.
    httpOnly:true,
    // secure: true → HTTPS 연결에서만 쿠키를 전송한다.
    //   평문(HTTP) 통신 중 네트워크에서 쿠키가 탈취되는 것을 막는다.
    //   단, localhost 는 브라우저가 예외로 취급해 개발 중 HTTP 에서도 동작한다.
    //   (보통 process.env.NODE_ENV === 'production' 으로 조건부 설정하기도 함)
    secure:true,
    // sameSite: 다른 사이트에서 시작된 요청에 쿠키를 실어 보낼지 결정 (CSRF 방어)
    //   'strict' → 같은 사이트 요청에서만 전송. 외부 링크를 클릭해 들어와도 전송 안 됨(로그인 풀린 것처럼 보일 수 있음).
    //   'lax'    → 같은 사이트 요청 + 외부에서 링크 클릭 같은 최상위 GET 이동 시에는 전송.
    //              외부 사이트의 POST 폼 제출, iframe, fetch 등에는 전송 안 됨. (브라우저 기본값, 가장 무난)
    //   'none'   → 모든 교차 사이트 요청에 전송. 반드시 secure: true 와 함께 써야 한다.
    sameSite: 'lax',
    // path: 이 경로(와 하위 경로)로 가는 요청에만 쿠키를 보낸다.
    //   '/' 이면 사이트 전체에서 쿠키가 전송된다. '/admin' 으로 하면 /admin/** 요청에만 전송.
    path:'/',
    // maxAge: 쿠키 유효 시간(초 단위). 60 * 15 = 900초 = 15분 후 브라우저가 자동 삭제.
    //   생략하면 "세션 쿠키"가 되어 브라우저를 닫을 때 삭제된다.
    //   expires(Date 객체)로 만료 시각을 직접 지정할 수도 있으며, 둘 다 있으면 maxAge 가 우선.
    //   access token 은 탈취 피해를 줄이기 위해 짧게, refresh token 은 길게 잡는 것이 일반적.
    maxAge: 60 * 15
  })

  redirect('/login');

}
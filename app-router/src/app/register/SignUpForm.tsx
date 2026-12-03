"use client";

import { createUser } from "@/actions/createUser";
import { useActionState } from "react";

export default function SignUpForm() {
  // [Server Action이 돌려준 값, form에 넣을 action, 실행 중인지]
  const [state, formAction, isPending] = useActionState(createUser, null);

  return (
    <form action={formAction}>
      <div>
        <label>
          이메일 :
          <input name="email" type="email" className="border-b m-2" />
        </label>
      </div>
      <div>
        <label>
          비밀번호 :
          <input name="password" type="password" className="border-b m-2" />
        </label>
      </div>
      {state?.message && <p className="text-red-400 mt-4">{state.message}</p>}
      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-emerald-600 px-3 py-1 rounded mt-10 disabled:opacity-50"
      >
        {isPending ? "가입 중..." : "회원가입"}
      </button>
    </form>
  );
}
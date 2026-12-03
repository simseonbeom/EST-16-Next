

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchForm() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(keyword.trim())}`);
  };

  return (
    <form onSubmit={onSubmit} className="border border-gray-600 p-2 m-4 rounded flex justify-center">
      <label htmlFor="search" className="sr-only">
        작가 이름
      </label>
      <input
        type="search"
        id="search"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="border border-amber-50 rounded indent-2"
      />
      <button type="submit" className="bg-blue-500 px-2 py-0.5 ml-2 rounded text-white">
        검색
      </button>
    </form>
  );
}
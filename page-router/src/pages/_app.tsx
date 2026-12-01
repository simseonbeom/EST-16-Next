import "@/styles/globals.css";
import type { AppProps } from "next/app";
import GlobalLayout from "../components/GlobalLayout";
import { NextPage } from "next";
import { ReactElement, ReactNode } from "react";


// global layout settings 


export type NextPageWithLayout<P = object> = NextPage<P> & {
  getLayout?: (page: ReactElement) => ReactNode
}

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout
}

export default function App({ Component, pageProps }: AppPropsWithLayout) {

  const getLayout = Component.getLayout ?? ((page)=>page);

  return (
    <>
      <GlobalLayout>
        { getLayout(<Component {...pageProps} />) }
      </GlobalLayout>
    </>
  )
}

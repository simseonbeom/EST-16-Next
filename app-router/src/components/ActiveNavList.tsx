'use client'

import { usePathname } from "next/navigation"
import NavList from "./NavList"


function ActiveNavList() {

  const pathname = usePathname();

  return <NavList pathname={pathname}></NavList>
  
}

export default ActiveNavList
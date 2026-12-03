import { navItems } from "@/utils/navigation";
import tw from "@/utils/tw";
import Link from "next/link";

const isActive = (pathname:string, href:string) => 
  href === '/' ? pathname === '/' : pathname.startsWith(href);


function NavList({pathname}:{pathname:string}) {

  return (
    <ul className="flex gap-3 text-xs">
      {
        navItems.map(({href, label}) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
            <Link
              href={href}
              aria-current={active ? 'page' : undefined}
              className={
                tw(
                  "hover:text-red-400 transition-colors font-bold",
                  active && "text-red-500 underline"
                )
              }
            >{label}</Link>
          </li>
          )
        })
      }
    </ul>
  )
}
export default NavList
import { Link } from "react-router-dom"

export const CustomLink = ({to,children,...props})=>{
    const path=window.location.pathname
    return(
      <li style={{  listStyle: 'none'}}  className={path===to?'active':""}>
        <Link  to={to}{...props}>{children}</Link>
        
      </li>
    )
  } 
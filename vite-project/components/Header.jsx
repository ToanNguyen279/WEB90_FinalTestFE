import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Header = () => {
    const location = useLocation()

    const currentPath = location.pathname

    return (
        <>
            <div className='limit'>
                <ul className='flex justify-around font-bold'>
                    <li className={currentPath === '/' ? "currentPage" : "hover"}><Link to={'/'}>Giáo viên</Link></li>
                    <li className={currentPath === '/position' ? "currentPage" : "hover"}><Link to={'/position'}>Vị trí công việc</Link></li>
                </ul>
            </div>
        </>
    )
}

export default Header
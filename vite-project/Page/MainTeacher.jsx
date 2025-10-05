import React from 'react'
import { useState } from 'react'
import Header from '../components/Header'
import ModalTeacher from '../components/ModalTeacher'
import Teacher from '../components/Teacher'

const MainTeacher = () => {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div>
            <Header></Header>
            <Teacher setIsOpen={setIsOpen} ></Teacher>
            {isOpen ? <ModalTeacher setIsOpen={setIsOpen}></ModalTeacher> : null}
        </div>
    )
}

export default MainTeacher
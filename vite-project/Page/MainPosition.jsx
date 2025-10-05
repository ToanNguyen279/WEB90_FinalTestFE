import React, { useState } from 'react'
import Header from '../components/Header'
import Position from '../components/Position'
import ModalPosition from '../components/ModalPosition'

const MainPosition = () => {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <div>
            <Header></Header>
            <Position setIsOpen={setIsOpen}></Position>
            {isOpen ? <ModalPosition setIsOpen={setIsOpen}></ModalPosition> : null}
        </div>
    )
}

export default MainPosition
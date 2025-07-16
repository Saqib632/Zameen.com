'use client'
import React from 'react'
import { IoIosArrowUp } from "react-icons/io";

const Bottom = () => {
  return (
    <div className="bottom-bar">
      <div>
        © Copyright 2007 - 2025 Zameen.com. All Rights Reserved
      </div>
      <div className="bottom-bar__icontop">
        <div className="bottom-bar__top">
          Top
        </div>
        <div className="bottom-bar__icon" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <IoIosArrowUp />
        </div>
      </div>
    </div>
  )
}

export default Bottom

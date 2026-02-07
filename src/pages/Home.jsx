import React from 'react'
import {useRef, useEffect } from 'react';

export default function Home() {
    const expd = JSON.parse(localStorage.getItem("expd")) || [];
    const exp=expd;
    const type = JSON.parse(localStorage.getItem("type")) || [];
    const date = JSON.parse(localStorage.getItem("date")) || [];
    const time = JSON.parse(localStorage.getItem("time")) || [];
    const inc = JSON.parse(localStorage.getItem("inc")) || 0;
    const sum = expd.reduce((total, item) => total + parseInt(item), 0);

  return (
    <div className='min-h-screen flex justify-evenly mt-[10vh] space-[5vh] flex-wrap'>
        <div className="h-[25vh] w-[25vw] rounded-3xl border border-gray-100 flex flex-col justify-center items-center drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)] relative bg-white hover:-top-2">
            <h1 className='text-[3vh] text-gray-700 mb-[2vh]'>INCOME</h1>
            <h1 className='text-[4vh] mb-[1vh]'>₹ {inc}</h1>
            <h1 className='text-[2vh] text-gray-700'>Your income this month</h1>
        </div>
        <div className="h-[25vh] w-[25vw] rounded-3xl border border-gray-100 flex flex-col justify-center items-center drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)] relative bg-white hover:-top-2">
            <h1 className='text-[3vh] text-gray-700 mb-[2vh]'>EXPENSES</h1>
            <h1 className='text-[4vh] mb-[1vh]'>₹ {sum}</h1>
            <h1 className='text-[2vh] text-gray-700'>Your expenses this month</h1>
        </div>
        <div className="h-[25vh] w-[25vw] rounded-3xl border border-gray-100 flex flex-col justify-center items-center drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)] relative bg-white hover:-top-2">
            <h1 className='text-[3vh] text-gray-700 mb-[2vh]'>REMAINING</h1>
            <h1 className='text-[4vh] mb-[1vh]'>₹ {inc-sum}</h1>
            <h1 className='text-[2vh] text-gray-700'>Remaining Amount you have</h1>
        </div>
        <div className="w-[90vw] rounded-3xl border border-gray-100 flex flex-col p-[2vh] drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)] relative bg-white">
            <h2 className='text-[2.5vh] text-gray-700'>Recent Expenses</h2>
            <h2 className='text-[2vh] text-gray-700 mb-[5vh]'>Your latest transactions</h2>
            <div className="flex flex-col space-y-4">
                {exp.map((e,i) => {
                    return(
                    <div key={i} className="bg-gray-300 flex p-[1vh] font-medium rounded-sm">
                        <div className="px-[3vw] max-w-[12vw]">₹ {e}</div>
                        <div className="px-[25vw] max-w-[18vw]">{type[i]}</div>
                        <div className="max-w-[10vw]">{time[i]}</div>
                        <div className="pl-[10vw] max-w-[10vw]">{date[i]}</div>
                    </div>
                    )
                })}
            </div>
        </div>
    </div>
  )
}

import React, { useEffect, useState } from 'react'
 
export default function Expendure() {

    let [inc,setInc]=useState(0);
    let [ep,setE]=useState('');
    let [t,setT]=useState('');
    let [expd,setExpd]=useState([]);
    let [type,setType]=useState([]);
    let [time,setTime]=useState([]);
    let [date,setDate]=useState([]);

    let handel=(e)=>{
        e.preventDefault();
        localStorage.setItem("inc", JSON.stringify(inc));
    }
    let handel2=(e)=>{
        e.preventDefault();
        const now = new Date();
        setTime([...time,now.toLocaleTimeString()]);
        setDate([...date,now.toLocaleDateString()]);
        setExpd([...expd,ep]);
        setType([...type,t]);
        let expdList = JSON.parse(localStorage.getItem("expd")) || [];
        let typeList = JSON.parse(localStorage.getItem("type")) || [];
        let dateList = JSON.parse(localStorage.getItem("date")) || [];
        let timeList = JSON.parse(localStorage.getItem("time")) || [];
        expdList.push(ep);
        typeList.push(t);
        dateList.push(now.toLocaleDateString());
        timeList.push(now.toLocaleTimeString());
        localStorage.setItem("expd", JSON.stringify(expdList));
        localStorage.setItem("type", JSON.stringify(typeList));
        localStorage.setItem("date", JSON.stringify(dateList));
        localStorage.setItem("time", JSON.stringify(timeList));
    }

  return (
    <div className='min-h-screen p-[5vh] flex flex-col justify-evenly items-center'>
        <div className="income flex justify-center items-center h-[30vh] w-[40vw] border rounded-2xl ">
            <form onSubmit={handel} className='flex flex-col items-center'>
                <h4 className='text-[2.5vh] text-center'>Enter Your Monthly Income</h4>
                <input type="text" className='border mt-[2vh] p-[0.5vh] rounded text-center' value={inc} onChange={(e)=>(setInc(e.target.value))} />
                <button type="submit" className='mt-[5vh] h-[4vh] w-[8vh] bg-blue-600 text-white rounded'>Save</button>
            </form>
        </div>
        <div className="income flex justify-center items-center h-[40vh] w-[40vw] border rounded-2xl ">
            <form onSubmit={handel2} className='flex flex-col items-center'>
                <h4 className='text-[2.5vh] text-center'>Expenses Cost</h4>
                <input type="text" className='border mt-[2vh] p-[0.5vh] rounded text-center' value={ep} onChange={(e)=>(setE(e.target.value))}/>
                <h4 className='text-[2.5vh] text-center mt-[5vh]'>Expenses Type</h4>
                <input type="text" className='border mt-[2vh] p-[0.5vh] rounded text-center' value={t} onChange={(e)=>(setT(e.target.value))} />
                <button type="submit" className='mt-[5vh] h-[4vh] w-[8vh] bg-red-600 text-white rounded'>Save</button>
            </form>
        </div>
    </div>
  )
}

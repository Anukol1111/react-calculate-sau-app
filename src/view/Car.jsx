import React from 'react'
import { Link } from 'react-router-dom'

export default function Car() {
    return (
        <>
            <div className='w-2/3 mx-auto mt-20 flex flex-col items-center
                            shadow-lg rounded-lg p-10'>
                <h1 className='text-2xl font-bold'>Car Installment Calculator</h1>
                <h3 className='text-gray-500'>คำนวณ Car Installment</h3>
                <img src='/storage/car.png' alt="car" className='w-30 mt-5' />

                <div className='w-full mt-5'>
                    <h3>ชื่อผู้คำนวณ</h3>
                    <input type="text" placeholder=''
                        className='w-full border border-gray-400 rounded p-2 mb-3' />
                    <h3>ราคารถ (บาท)</h3>
                    <input type="number" placeholder=''
                        className='w-full border border-gray-400 rounded p-2 mb-3' />
                    <h3>ดอกเบี้ยต่อปี (%)</h3>
                    <input type="number" placeholder=''
                        className='w-full border border-gray-400 rounded p-2 mb-3' />
                    <h3>เงินดาวน์ (%)</h3>
                    <div className='flex gap-4 mb-3'>
                        {[15, 20, 25, 30, 35].map((val) => (
                            <label key={val} className='flex items-center gap-1 cursor-pointer'>
                                <input type="radio" name="downpayment" value={val} />
                                {val}%
                            </label>
                        ))}
                    </div>
                    <h3>จำนวนเดือนที่ผ่อน</h3>
                    <select className='w-full border border-gray-400 rounded p-2'>
                        {[24, 36, 48, 60, 72, 84].map((m) => (
                            <option key={m} value={m}>{m} เดือน</option>
                        ))}
                    </select>
                </div>

                <div className='w-full flex gap-3 mt-5'>
                    <button className='flex-1 bg-blue-600 p-3 rounded cursor-pointer
                                       hover:bg-blue-800 text-white font-bold'>
                        <h3>คำนวณ</h3>
                    </button>
                    <button className='flex-1 bg-gray-300 p-3 rounded cursor-pointer
                                       hover:bg-gray-500 text-black font-bold'>
                        <h3>ล้างข้อมูล</h3>
                    </button>
                </div>

                <div className='flex gap-2 mt-5 items-center'>
                    <h3>ผ่อนชำระต่อเดือน:</h3>
                    <h3 className='text-2xl font-bold text-blue-600'>0.00</h3>
                    <h3>บาท</h3>
                </div>

                <Link to="/" className='w-full bg-gray-300 mt-3 p-3 rounded cursor-pointer
                                   hover:bg-gray-500 text-black font-bold text-center'>
                    <h3>กลับหน้าหลัก</h3>
                </Link>
            </div>
        </>
    )
}

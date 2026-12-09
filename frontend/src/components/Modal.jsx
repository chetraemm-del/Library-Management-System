import React from 'react'
import { IoCloseCircle } from 'react-icons/io5'

function Modal({open, onClose, title, children}) {
  return (
   <>
   <div className={`fixed inset-0 z-[999] flex items-center justify-center bg-[#211d45]/30 p-3 backdrop-blur-sm transition-all duration-300 sm:p-4 ${open ? 'visible' : 'invisible'} `}>
                    <div className={`relative flex max-h-[calc(100vh-1.5rem)] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl transition-all duration-300 sm:max-h-[calc(100vh-2rem)] ${open ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}>
                            <div className='flex shrink-0 items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-6'>
                                    <h1 className='text-xl font-semibold'>{title || ""}</h1>
                                    <button onClick={onClose} className='grid h-10 w-10 shrink-0 place-items-center cursor-pointer rounded-lg text-lg text-red-600 hover:bg-red-50'>
                                        <IoCloseCircle />
                                    </button>
                            </div>
                            <div className='min-h-0 flex-1 overflow-y-auto p-4 sm:p-6'>
                                    {children}
                            </div>
                    </div>
            </div>
   </>
  )
}

export default Modal

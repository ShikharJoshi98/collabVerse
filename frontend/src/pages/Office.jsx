import { FaRegUserCircle } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

export default function Office() {
    return (
        <main className="py-5 px-5 sm:px-10">
            <div className="bg-[#fafafc] flex items-center justify-between py-4 px-4 sm:px-6 border border-black/15 shadow-lg rounded-lg">
                <div>
                    <h1 className="font-semibold text-xl text-zinc-800">Hello Aman!</h1>
                    <p className="text-zinc-700 mt-1 text-xs">Let's make it a productive day!</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex gap-2">
                        <div className="relative">
                            <FaRegUserCircle className="text-black/50 text-[38px]" />
                            <div className="bg-green-500 border border-white w-3 h-3 absolute shadow-lg right-0 bottom-1 rounded-full"></div>
                        </div>
                        <div className="sm:block hidden">
                            <h3 className="text-sm">Aman Verma</h3>
                            <p className="text-xs text-black/50">Active</p>
                        </div>
                    </div>
                    <IoIosArrowDown className="text-black/60 mt-1 sm:block hidden cursor-pointer" />
                </div>
            </div>
        </main>
    )
}
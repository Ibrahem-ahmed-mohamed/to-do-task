import { FaPlus } from "react-icons/fa6";
import { CiFilter } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";
import { PiBellBold } from "react-icons/pi";
import React, { useState } from "react";

export default function Navbar() {
	const [isopen, setisopen] = useState(false);

	const today = new Date();
	return (
		// navbar
		<div className="mt-10 w-full flex justify-between items-center ">
			{/* left side nav */}
			<div>
				<div className="flex gap-3">
					<h1 className="font-bold text-[34px]">Good Morning, Omar</h1>
					<img src="../../../public/images/Frame 1000005946.png" alt="" />
				</div>
				<div className="flex gap-1.5 text-[#797979]">
					<p>It's </p>
					<p>{today.toLocaleDateString("en-EG", { weekday: "long" })}</p>
					<p>{today.toLocaleDateString("en-EG", { day: "2-digit" })}</p>
					<p>{today.toLocaleDateString("en-EG", { month: "long" })}</p>
					<p>{today.toLocaleDateString("en-EG", { year: "numeric" })}</p>
				</div>
			</div>
			{/* right side nav */}
			<div className="me-9 flex gap-3 items-center">
				{/*  New task button */}

				<button
					onClick={() => setisopen(true)}
					className="flex items-center bg-[#E6F2EF] py-2 border border-dashed border-[2px] gap-2.5 clgreen border-[#007F5F] rounded-xl px-6 "
				>
					<FaPlus />
					<p>New Task</p>
				</button>
				{isopen === true ?
					<div
						className="bg-amber-300 flex justify-center items-center w-100  "
						onClick={() => setisopen(false)}
					>
						{/* div add task */}
						<div
							className="rounded rounded-2xl bg-amber-50 p-6 "
							onClick={(e) => {
								e.stopPropagation();
							}}
						>
							<div>
								{/* task name */}
								<div className="flex flex-col">
									<label htmlFor="name" className="mb-3 font-semibold">
										Task Name
									</label>
									<input
										name="taskname"
										type="text"
										id="name"
										placeholder="task name"
										className="py-5 ps-4 border border-[#00000033] rounded-4xl"
									/>
								</div>
								{/* note */}
								<div className="flex flex-col">
									<label htmlFor="name" className="mb-3 font-semibold">
										Note
									</label>
									<input
										name="note"
										type="text"
										id="name"
										placeholder="Note"
										className="py-5 ps-4 border border-[#00000033] rounded-4xl"
									/>
								</div>
								{/* date */}
								<calendar-date className="cally bg-base-100 border border-base-300 shadow-lg rounded-box">
									<svg
										aria-label="Previous"
										className="fill-current size-4"
										slot="previous"
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
									>
										<path
											fill="currentColor"
											d="M15.75 19.5 8.25 12l7.5-7.5"
										></path>
									</svg>
									<svg
										aria-label="Next"
										className="fill-current size-4"
										slot="next"
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
									>
										<path
											fill="currentColor"
											d="m8.25 4.5 7.5 7.5-7.5 7.5"
										></path>
									</svg>
									<calendar-month></calendar-month>
								</calendar-date>
							</div>
						</div>
					</div>
				:	null}

				{/*  filter button */}
				<button className="py-3 px-4 flex gap-2  items-center border rounded-xl border-[#0000001A]">
					<CiFilter />
					<p className="font-normal me-7">Filter</p>
					<IoIosArrowDown />
				</button>
				{/* bell button */}
				<button className="bg-[#F5F5F5] rounded-[8px] p-3 h-fit">
					<PiBellBold />
				</button>
			</div>
		</div>
	);
}

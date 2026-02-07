import { Link } from "react-router";

export default function Leftside() {
	return (
		// left side //
		<div className=" bggreenw h-screen w-[15%] flex flex-col justify-around">
			{/* list button */}
			<div className="flex flex-col justify-around ">
				{/* logo */}
				<div className="flex justify-center  ">
					<img src="../../../public/images/Frame 3.png" alt="logo" />
				</div>
				{/* list button top */}
				<div className="flex flex-col gap-[8px] mt-10">
					{/* New tasks */}
					<Link to={"/main/newtask"}  className="flex items-center rounded-[12px] hover:bg-[#CDE4DE] py-2.5 hoverbutton justify-around">
						<div className="flex items-center gap-3">
							<img
								src="../../../public/images/Vector.png"
								className="bg-[#AAD4C9] p-2.5 rounded-[8px]"
								alt="task-icon"
							/>
							<p>New Tasks</p>
						</div>
						<div>
							<p className="bggreen numberpro rounded-[14px] py-0.5 px-2.5 text-white">
								12
							</p>
						</div>
					</Link>
					{/* in progress */}
					<Link
						to={"/main/progress"}
						className="   flex items-center justify-around rounded-[12px] hover:bg-[#CDE4DE] py-2.5 hoverbutton"
					>
						<div className="flex items-center gap-3">
							<img
								src="../../../public/images/clock-three (4) 1.png"
								className="bg-[#FFEDC1] p-2.5 rounded-[8px]"
								alt="task-icon"
							/>
							<p>In progress</p>
						</div>
						<div>
							<p className="bggreen numberpro rounded-[14px] py-0.5 px-2.5 text-white">
								12
							</p>
						</div>
					</Link>
					{/* completed */}
					<Link to={"/main/completed"} className="flex items-center justify-around rounded-[12px] hover:bg-[#CDE4DE] py-2.5 hoverbutton">
						<div className="flex items-center gap-3">
							<img
								src="../../../public/images/Vector (1).png"
								className="bg-[#E3E0FC] p-2.5 rounded-[8px]"
								alt="task-icon"
							/>
							<p>Completed</p>
						</div>
						<div>
							<p className="bggreen numberpro rounded-[14px] py-0.5 px-2.5 text-white">
								12
							</p>
						</div>
					</Link>
					{/* out dated */}
					<Link to={"/main/outdate"} className="flex items-center justify-around rounded-[12px] hover:bg-[#CDE4DE] py-2.5 hoverbutton">
						<div className="flex items-center gap-3">
							<img
								src="../../../public/images/cross-circle (5) 1.png"
								className="bg-[#FCD0E6] p-2.5 rounded-[8px]"
								alt="task-icon"
							/>
							<p>Out Dated</p>
						</div>
						<div>
							<p className="bggreen numberpro rounded-[14px] py-0.5 px-2.5 text-white">
								12
							</p>
						</div>
					</Link>
					{/* end list */}
				</div>
			</div>
			{/* list button bottom */}
			<div className=" flex flex-col gap-[8px]">
			<hr className="mb-10 text-[#0000001A]" />
				{/* profile */}
				<Link to={"/main/profile"} className="rounded-[12px] ps-7.5 hover:bg-[#CDE4DE] py-2.5 hoverbutton">
					<div className="flex items-center gap-3">
						<img
							src="../../../public/images/user (6) 1.png"
							className="bgl p-2.5 rounded-[8px]"
							alt="profile-icon"
						/>
						<p>Profile</p>
					</div>
				</Link>
				{/* setting */}
				<Link to={"/main/setting"} className="rounded-[12px] ps-7.5 hover:bg-[#CDE4DE] py-2.5 hoverbutton">
					<div className="flex items-center gap-3">
						<img
							src="../../../public/images/settings (3) 1.png"
							className="bgl p-2.5 rounded-[8px]"
							alt="profile-icon"
						/>
						<p>Setting</p>
					</div>
				</Link>
				{/* help center */}
				<Link to={"/main/helpcenter"} className="rounded-[12px] ps-7.5 hover:bg-[#CDE4DE] py-2.5 hoverbutton">
					<div className="flex items-center gap-3">
						<img
							src="../../../public/images/user-headset (2) 1.png"
							className="bgl p-2.5 rounded-[8px]"
							alt="help-icon"
						/>
						<p>Help Center</p>
					</div>
				</Link>
				{/* log out */}
				<Link to={"/main/logout"} className="ps-7.5">
					<div className="flex items-center gap-3">
						<img
							src="../../../public/images/sign-out-alt (1) 1.png"
							className="logout p-2.5 rounded-[8px]"
							alt="sign-out-icon"
						/>
						<p className="text-[#D00606]">Log Out</p>
					</div>
				</Link>
				{/* end list button bottom */}
			</div>
		</div>
	);
}

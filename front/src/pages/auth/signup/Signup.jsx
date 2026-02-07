import Imageauth from "../../../components/image-auth/Imageauth";
import { Link } from "react-router";
export default function Signup() {
	return (
		<div className="p-15 justify-around flex gap-20.5">
			{/* left side */}
			<div className="w-100 flex flex-col justify-center  ">
				<div className="flex items-center flex-col ">
					<h2 className="font-semibold  text-[36px]">Creat Account</h2>
					<p className="text[18px] font-normal">Creat a new account for free</p>
				</div>
				{/* form */}
				<form className="mt-10 flex flex-col gap-8  ">
					{/* inputs-form */}
					<div className="flex flex-col gap-6">
						{/* input-name */}
						<div className="flex flex-col">
							<label htmlFor="name" className="mb-3 font-semibold">
								Name
							</label>
							<input
								name="Name"
								type="text"
								id="name"
								placeholder="Ahmed Mohamed"
								className="py-5 ps-4 border border-[#00000033] rounded-4xl"
							/>
						</div>
						{/* input-emil */}
						<div className="flex flex-col">
							<label htmlFor="name" className="mb-3 font-semibold">
								Email
							</label>
							<input
								name="Email"
								type="text"
								id="name"
								placeholder="Ahmed Mohamed"
								className="py-5 ps-4 border border-[#00000033] rounded-4xl"
							/>
						</div>
						{/* input-password */}
						<div className="flex flex-col">
							<label htmlFor="name" className="mb-3 font-semibold">
								Password
							</label>
							<input
								name="Password"
								type="text"
								id="name"
								placeholder="Ahmed Mohamed"
								className="py-5 ps-4 border border-[#00000033] rounded-4xl"
							/>
						</div>
					</div>
					{/* button-register */}
					<div>
						<button className="bggreen text-white rounded-xl py-[14.5px] w-full">
							register
						</button>
					</div>
					{/* input if email available */}
					<div className="flex justify-center">
						<p>Already have an account?</p>
						<Link to={"/main/newtask"} className="clgreen">
							Login
						</Link>
					</div>
				</form>
			</div>
			{/* right side */}
			<div className="sm:hidden md:hidden lg:block xl:block">
				<Imageauth />
			</div>
		</div>
	);
}

import Leftside from "../../../components/left-side/Leftside";
import { Outlet } from "react-router";
import Navbar from "../../../components/navbar/Navbar";

export default function Mainfootnav() {
	return (
		<div className="flex">
			<Leftside/>
			<div className="mx-6 w-[85%] flex flex-col gap-10">
				<Navbar />
				<Outlet />
			</div>
		</div>
	);
}

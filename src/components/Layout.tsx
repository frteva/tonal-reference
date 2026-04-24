import { Outlet, NavLink } from "react-router";

export default function Layout() {
	return (
		<div className="flex flex-row h-screen">
			<div className="basis-3xs p-8 bg-zinc-100">
				<nav className="flex flex-col gap-2">
					<NavLink to="/">Home</NavLink>
					<NavLink to="/introduction">Introduction</NavLink>
					<NavLink to="/page2">Page2</NavLink>
					<NavLink to="/page3">Page3</NavLink>
				</nav>
			</div>
			<div className="flex-1 p-8">
				<Outlet />
			</div>
		</div>
	);
}





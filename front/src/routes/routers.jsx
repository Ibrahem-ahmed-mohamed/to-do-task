import { createBrowserRouter } from "react-router";
import Mainlayout from "../pages/layout/mainlayout/Mainlayout";
import Signup from "../pages/auth/signup/Signup";
import Login from "../pages/auth/login/Login";
import Mainfootnav from "../pages/layout/footer-nav/Mainfootnav";
import Newtask from "../pages/tasks/new task/Newtask";
import Inprogress from "../pages/tasks/in progress/Inprogress";
import Completed from "../pages/tasks/completed/Completed";
import Outdated from "../pages/tasks/out dated/Outdated";
import Profile from "../pages/services/profile/Profile";
import Settings from "../pages/services/setting/settings";
import Helpcenter from "../pages/services/help-center/Helpcenter";
import Logout from "../pages/services/log-out/Logout";







const router=createBrowserRouter([

    {
        path:"/",
        element:<Mainlayout/>,
        children:[
            {
                path:"/",
                element:<Signup/>
            },
            {
                path:"/login",
                element:<Login/>
            },
            
        ]
    },
    {
        path:"/main/",
        element:<Mainfootnav/>,
        children:[
                        {
                path:"/main/newtask",
                element:<Newtask/>
            },
            {
                path:"/main/progress",
                element:<Inprogress/>
            },
            {
                path:"/main/completed",
                element:<Completed/>
            },
            {
                path:"/main/outdate",
                element:<Outdated/>
            },
            {
                path:"/main/profile",
                element:<Profile/>
            },
            {
                path:"/main/setting",
                element:<Settings/>
            },
            {
                path:"/main/helpcenter",
                element:<Helpcenter/>
            },
            {
                path:"/main/logout",
                element:<Logout/>
            }
        ]
    }

])
export default router;
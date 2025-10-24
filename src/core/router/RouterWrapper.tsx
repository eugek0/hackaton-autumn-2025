import App from "@/App"
import { createBrowserRouter, RouterProvider, type RouteObject } from "react-router-dom"


const RouterWrapper = () => {
    const routes: RouteObject[] = [
        {
            path: "/",
            element: <App />,
        }
    ]

    const router = createBrowserRouter(routes)

    return <RouterProvider router={router}/>
}

export default RouterWrapper;
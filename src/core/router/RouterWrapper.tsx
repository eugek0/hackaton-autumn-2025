import App from "@/App"
import type { RouteObject } from "react-router-dom"


const RouterWrapper = () => {
    const routes: RouteObject[] = [
        {
            path: "/",
            element: <App />,
        }
    ]
}
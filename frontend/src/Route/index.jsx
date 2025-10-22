import Genelogy from "../components/Genelogy"
import AddGenelogy from "../components/AddGenelogy"
import ReviewGenelogy from "../components/ReviewGenelogy"
import NewGenelogy from "../components/NewGenelory"
import Layout from "../Layout"
import { Navigate } from "react-router-dom";  

export const route = [
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/users" replace /> 
      },
      {
        path: "users", 
        element: <Genelogy />,
        children: [
          {
            path: ":id",
            element: <AddGenelogy />
          }
        ]
      },
      {
        path: "genelogy", 
        children: [
          {
            index: true, 
            element: <ReviewGenelogy />
          },
        ]
      },
      {
            path: "/add",  
            element: <NewGenelogy />
      }
    ]
  }
]
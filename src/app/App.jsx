import { Routes, Route } from "react-router-dom"
import { Albums, Posts, Comments } from "../components/pages"
import { Layout } from "../components/tamplates/Layout/Layout"


export function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/posts" element={<Posts />} />
          <Route path="/albums" element={<Albums />} />
        </Route>
      </Routes>
    </>
  )
}



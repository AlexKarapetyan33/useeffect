import { useState, useEffect } from "react"

export const Posts = () => {

  const [posts, setPosts] = useState([])

  useEffect(() => {
      fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(json => setPosts(json))
  }, [])
  return (
     <> 
      {
        posts.map((post) => {
          return <div key={post.id}>
            <p>{post.title}</p>
          </div>
        })
      }
    </>
  )
}

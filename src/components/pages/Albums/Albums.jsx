import { useState, useEffect } from "react"

export const Albums = () => {

  const [albums, setAlbums] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/albums')
      .then(response => response.json())
      .then(json => setAlbums(json))
      return () => {
        
      }
  }, [])

  return (
    <> 
      {
        albums.map((album) => {
          return <div key={album.id}>
            <p>{album.title}</p>
          </div>
        })
      }
    </>
  )
}

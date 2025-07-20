'use client'

import { useShape } from '@electric-sql/react'

type Post = {
  id: number
  title: string
  content: string
}


export default function Posts() {
// Here we are fetching the data from the electric instead of postgres.
const { data, isLoading, isError } = useShape<Post>({
  url: 'http://localhost:5133/v1/shape',
  params: {
    table: "post",
    columns: ['id', 'title', 'content'],
    replica: 'full',
    secret: 'some-long-random-secret' 
  }
})

  if (isLoading) return <p>Loading posts...</p>
  if (isError) return <p>Failed to load</p>

  return (
    <ul>
      {data.map(post => (
        <li key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
        </li>
      ))}
    </ul>
  )
}

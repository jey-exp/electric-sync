'use client';

import axios from 'axios';
import { useState } from 'react';

export default function AddPostPage() {
  //Add a new record to the post table
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [published, setPublished] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await axios.post("/api/addpost/addapost", {title, content, published})
    // const res = await fetch('/api/addpost/addapost', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ title, content, published }),
    // });
    console.log(response);
    
    if (response.data.msg === "success") {
      setMessage('Post added successfully!');
      setTitle('');
      setContent('');
      setPublished(false);
    } else {
      setMessage('Failed to add post.');
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Add New Post</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <label>
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
          />
          Published
        </label>
        <button type="submit">Add Post</button>
      </form>
      <div className='p-10 flex w-screen justify-center'>
        <h1 className='font-bold text-shadow-green-700' style={{color: "green"}}>See <span style={{color:"red"}}> /allpost </span> to get all the added post from electric</h1>
      </div>
      {message && <p>{message}</p>}
    </div>
  );
}

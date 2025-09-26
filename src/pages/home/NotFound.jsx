import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="container mt-5">
        <h1 className="text-danger">Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link className='btn btn-danger' to="/">Go Home</Link>

    </div>
  )
}

export default NotFound
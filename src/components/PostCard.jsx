import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {
    
  return (
    <Link to={`/post/${$id}`}>
        <div className='w-full bg-gray-200 rounded-xl shadow-none hover:shadow-2xl transition-shadow p-4 ml-1'>
            <div className='w-full justify-center mb-3 aspect-video overflow-hidden rounded-md bg-gray-200'>
                <img
                    src={appwriteService.getFileView(featuredImage)}
                    alt={title}
                    className='w-full h-full object-cover'
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        const previewUrl = appwriteService.getFilePreview(featuredImage);
                        if (previewUrl && e.currentTarget.src !== String(previewUrl)) {
                            e.currentTarget.src = String(previewUrl);
                        } else {
                            e.currentTarget.src = '/vite.svg';
                        }
                    }}
                />
            </div>
            <h2 className='text-lg font-semibold text-gray-900 truncate'>{title}</h2>
        </div>
    </Link>
  )
}


export default PostCard
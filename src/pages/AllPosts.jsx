import React, {useState, useEffect} from 'react'
import { Container, PostCard } from '../components'
import appwriteService from "../appwrite/config";

function AllPosts() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        appwriteService.getPosts([]).then((posts) => {
            if (posts) {
                setPosts(posts.documents)
                // Best-effort: ensure images are public for existing posts
                posts.documents.forEach((p) => {
                    if (p?.featuredImage) {
                        appwriteService.makeFilePublic(p.featuredImage)
                    }
                })
            }
        })
    }, [])
  return (
    <div className='w-full py-8 bg-gray-300'>
        <Container>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                {posts.map((post) => (
                    <PostCard key={post.$id} {...post} />
                ))}
            </div>
            </Container>
    </div>
  )
}

export default AllPosts
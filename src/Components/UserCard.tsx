import React from 'react'
import { GitHubUser } from "../Types/Github"


interface Props {
  user: GitHubUser;
}

export default function UserCard({ user }: Props) {
  return (
    <div className='border p-4 rounded-lg shadow-md'>
      <img 
        src={user.avatar_url} 
        alt={user.name || "GitHub User"} 
        className="w-24 h-24 rounded-full mx-auto"
      />
      <h2 className="text-xl font-bold mt-4 text-center">{user.name}</h2>

      <div className="flex justify-center gap-6 mt-5 text-center">
        <div><strong>Repos:</strong> {user.public_repos}</div>
        <div><strong>Followers:</strong> {user.followers}</div>
        
      </div>
    </div>
  )
}

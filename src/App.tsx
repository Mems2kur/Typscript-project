import React, { useState } from 'react'
import axios from 'axios';
import SearchBar from './Components/SearchBar'
import UserCard from './Components/UserCard';
import { GitHubUser } from './Types/Github';

function App() {
   const [query, setQuery] = useState<string>("");
    const [user, setUser] = useState<GitHubUser | null>(null);

     const handleSearch =async () => {
       
       try{
           axios.get(`https://api.github.com/users/${query}`).then((res)=>{
               console.log(res.data)
               
                 setUser(res.data);
           })
   
       }catch(err){
           console.log(err);
       }
     };


  return (
    <div className='bg-purple-300 flex flex-col items-center justify-center h-screen gap-10'>
      <SearchBar query={query} setQuery={setQuery}  handleSearch={ handleSearch}/>
      {user && <UserCard user={user} />}
    </div>
  )
}

export default App
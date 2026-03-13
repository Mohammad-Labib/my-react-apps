
import { Suspense } from 'react'
import Friends from './friends'
import './App.css'
import Batsman from './Batsman'
import Users from './users'
import Posts from './Posts'
import Players from './players'

// const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users")
//   .then(res => res.json())

//   const fetchFriends = async() =>{
//     const res = await fetch("https://jsonplaceholder.typicode.com/users")
//     return res.json()
//   }

// const fetchPosts = async () =>{
//   const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//   return res.json();
// }

function App() {

  // const friendsPromise = fetchFriends();
  // const postsPromise = fetchPosts();

  return (
    <>
        <h1>React + vita</h1>
        {/* <Batsman></Batsman> */}
        {/* <Suspense fallback={<h3>Loading...</h3>}>
          <Users fetchUsers = {fetchUsers}></Users>
        </Suspense> */}

        {/* <Suspense fallback={<h3>friends are comming now..</h3>}>
      <Friends friendsPromise = {friendsPromise}></Friends>
        </Suspense> */}

        {/* <Suspense fallback={<h4>Post Are Comming...</h4>}>
          <Posts postsPromise = {postsPromise}></Posts>
        </Suspense> */}
        <Players></Players>


    </> 
  )
}

export default App

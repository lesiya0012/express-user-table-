import React ,{useState, useEffect}from 'react'

const userList=()=>{
  const [user,setUser]=useState([]);

  useEffect(()=>{
    fetch("http://localhost:3000/users")
    .then(res=>res.json())
    .then(data =>setUser(data))
    .catch(error=>{
      console.log("fetch error",error)
    })
  },[])

  return(
    <div className="p-8 bg-gray-200 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Team Members</h2>
      <div className='flex flex-wrap justify-center gap-6'>
        {user.map(user=>(
          <div key={user.id} className='bg-white rounded-lg shadow-md p-6 w-72 hover:scale-105 transition duration-300'>
            <img src={user.photo} className="w-24 h-24 mx-auto rounded-full object-cover mb-4"></img>
            <h3 className="text-xl font-semibold text-center ">{user.name}</h3>
            <p className="text-sm text-center">{user.email}</p>
            <p className="block mt-2 text-center font-semibold text-blue-800">{user.designation}</p>
          </div>
        ))}
      </div>
    </div>
  )
};

export default userList

import React, { use } from 'react';
import User from './User';

const Users = ({fetchUsers}) => {
    const users = use(fetchUsers)
    console.log(users)
    return (
        <div className=''>
            <h1>Users: {users.length}</h1>
           <div className='grid grid-cols-3 gap-4'>
             {
                users.map(user=><User key={user.id} user={user}></User>)
            }
           </div>
        </div>
    );
};

export default Users;



// import React from 'react';

// const Users = ({users1}) => {
//     if(users1.name==='kabul'){
//         return (
//             <h1>True</h1>
//         )
//     }else{
//         return (<p>false</p>)
//     }
// };

// export default Users;




// function Users(Props){
//     console.log(Props)
//     return <>
//     <h1>Hello users: {Props.users.Name}</h1>
//     </>
// }
// export default Users


// const Users = ({users,users1})=>{
//     return <>
//     <h1>Hello React: {users.Name} {users.age}</h1>
//     <h1>Hello React: {users1.name}</h1>
//     </>
// }
// export default Users

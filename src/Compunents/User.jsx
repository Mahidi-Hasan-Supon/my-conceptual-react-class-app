import React from 'react';

const User = ({user}) => {
    return (
        <div className='border border-amber-950 bg-yellow-100 p-4'>
            <img src={user.photo} alt=""/>
        </div>
    );
};

export default User;
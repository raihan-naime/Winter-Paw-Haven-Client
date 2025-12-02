import React, { use } from 'react';
import { AuthContext } from '../Provider/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRouter = ({children}) => {
    const location = useLocation();
    // console.log(location);
    
    const {user} = use(AuthContext)
    // console.log(user);
    if(user){
        return children
    }
    return <Navigate state={location.pathname} to={'/auth/login'}></Navigate>;
};

export default PrivateRouter;
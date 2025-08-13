import React from 'react'
import { Route, Redirect } from 'react-router-dom'

function PrivateRoute({ children, ...rest }) {
    const isAuth = (localStorage.getItem('credentials') === 'true' ? "true" : false)
    return (
        <div>
            <Route {...rest} render={() => isAuth ? (children) : (<Redirect to="/dashboard" />)} />
        </div>
    )
}

export default PrivateRoute
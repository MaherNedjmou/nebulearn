import React from 'react';
import { Link } from 'react-router-dom';
import './AuthComponent.css';

class AuthComponent extends React.Component {
    constructor(props) {
        super(props);
    }

    renderAuthButtons() {
        if (localStorage.getItem('access')) {
            return (
                <button className='btn-logout' onClick={this.handleLogout}>Log Out</button>
            );
        } else {
            return (
                <div className='login-signup'>
                    <Link className='btn-login' to={'/login'}>Log In</Link>
                    <Link className='btn-signup' to={'/signup'}>Sign Up</Link>
                </div>
            );
        }
    }

    handleLogout = () => {
        // Ajoutez ici la logique pour déconnecter l'utilisateur
    }

    render() {
        return (
            <div>
                {this.renderAuthButtons()}
            </div>
        );
    }
}

export default AuthComponent;
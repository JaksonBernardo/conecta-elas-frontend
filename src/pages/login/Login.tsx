// pages/LoginPage.tsx (com children)
import loginAvatar from '../../assets/undraw_access-account_aydp.svg';

// COMPONENTS
import Button from '../../components/loginPage/button';
import InputLogin from '../../components/loginPage/input';
import CardLogin from '../../components/loginPage/card';

import { Link } from 'react-router-dom';

const LoginPage = () => {

    document.title = "Bem vindo";

    return (
        <div className="main-content">
            <CardLogin 
                avatar={loginAvatar} 
                title='Bem vindo' 
                subtitle='Digite seu email e senha para acessar a plataforma'
            >
                <div className="inputs">
                    <InputLogin type='email' placeholder='Email...' />
                    <InputLogin type='password' placeholder='Senha...' />
                </div>

                <div className="forget-password">
                    <a href="#">Esqueceu a senha?</a>
                </div>

                <div className="buttons">
                    <Button textButton="Login" />
                </div>

                <div className="signup">
                    Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
                </div>
            </CardLogin>
        </div>
    )
};

export default LoginPage;
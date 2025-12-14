// pages/LoginPage.tsx (com children)
import loginAvatar from '../../assets/undraw_onboarding_dcq2.svg';

// COMPONENTS
import Button from '../../components/loginPage/button';
import InputLogin from '../../components/loginPage/input';
import CardLogin from '../../components/loginPage/card';

import { Link } from 'react-router-dom';

const RegisterPage = () => {

    document.title = "Cadastre-se";

    return (
        <div className="main-content">
            <CardLogin 
                avatar={loginAvatar} 
                title='Cadastre-se' 
                subtitle='Digite seu nome, e-mail e senha'
            >
                <div className="inputs">
                    <InputLogin type='text' placeholder='Seu nome...' />
                    <InputLogin type='email' placeholder='Email...' />
                    <InputLogin type='password' placeholder='Senha...' />
                </div>

                <div className="buttons">
                    <Button textButton="Cadastre-se" />
                </div>

                <div className="signup">
                    Já possui uma conta? <Link to="/">Faça login</Link>
                </div>

            </CardLogin>
        </div>
    )
};

export default RegisterPage;
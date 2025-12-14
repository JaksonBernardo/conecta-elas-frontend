import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/login/Login";
import RegisterPage from "./pages/login/Register";

const AppRoutes = () => {

    return (
        <>
            <Routes>

                <Route path="/" element = {<LoginPage />}/>
                <Route path="/cadastro" element = {<RegisterPage />}/>

            </Routes>
        </>
    )

}

export default AppRoutes;
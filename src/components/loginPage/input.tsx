import '../../css/loginPage/input.css';

interface InputProps {
    placeholder: string,
    type: string
};

const InputLogin = ({ placeholder, type }: InputProps) => {

    return (
        <input 
            type={type}
            placeholder={placeholder}
        />
    )

}

export default InputLogin;

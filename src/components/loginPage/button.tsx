
import '../../css/loginPage/button.css';

interface ButtonProps {
    textButton: string
}

const Button = ({ textButton }: ButtonProps) => {

    return (
        <button className="btn-primary">{textButton}</button>
    )

};

export default Button;
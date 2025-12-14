
import { ReactNode } from "react";

interface CardProps {
    avatar: string,
    title: string,
    subtitle: string,
    children?: ReactNode
}

const CardLogin = ({ avatar, title, subtitle, children }: CardProps) => {

    return (
        <>
            <div className="login">

                <div className="avatar">
                    <img src={avatar} />
                </div>
                <h2 className="title">{title}</h2>
                <p className="subtitle">{subtitle}</p>
                
                {children}
            </div>
        </>
    )

}

export default CardLogin;
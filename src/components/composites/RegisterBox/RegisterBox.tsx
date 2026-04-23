import { Button } from "../../primitives/Button";
import { Card } from "../../primitives/Card";
import { Divider } from "../../primitives/Divider";
import { Input } from "../../primitives/Input";
import { TextLink } from "../../primitives/TextLink";
import { GoogleIcon } from "../../icons/GoogleIcon";
import { MailIcon } from "../../icons/MailIcon";
import { LockIcon } from "../../icons/LockIcon";
import { UserIcon } from "../../icons/UserIcon";
import logo from "../../../assets/logo_light_mode.png";
import "./RegisterBox.css";

export type RegisterBoxProps = {
    onCreateAccountClick?: () => void;
    onGoogleRegisterClick?: () => void;
    onLoginClick?: () => void;
};

export function RegisterBox({
    onCreateAccountClick,
    onGoogleRegisterClick,
    onLoginClick,
}: RegisterBoxProps) {
    return (
        <Card>
            <div className="register-box">
                <div className="register-box__header">
                    <img
                        src={logo}
                        alt="WayMate logo"
                        className="register-box__logo"
                    />

                    <h2 className="register-box__title">Create account</h2>
                </div>

                <div className="register-box__form">
                    <Input
                        type="text"
                        placeholder="Full name"
                        leftIcon={<UserIcon />}
                    />

                    <Input
                        type="email"
                        placeholder="Email"
                        leftIcon={<MailIcon />}
                    />

                    <Input
                        type="password"
                        placeholder="Password"
                        leftIcon={<LockIcon />}
                    />

                    <Input
                        type="password"
                        placeholder="Confirm password"
                        leftIcon={<LockIcon />}
                    />

                    <Button
                        fullWidth
                        onClick={onCreateAccountClick}
                    >
                        Create account
                    </Button>
                </div>

                <Divider label="or" />

                <Button
                    variant="secondary"
                    fullWidth
                    onClick={onGoogleRegisterClick}
                >
                    <>
                        <span>Continue with Google</span>
                        <GoogleIcon />
                    </>
                </Button>

                <div className="register-box__footer">
                    <span className="register-box__footer-text">
                        Already have an account?
                    </span>

                    <TextLink onClick={onLoginClick}>Login</TextLink>
                </div>
            </div>
        </Card>
    );
}

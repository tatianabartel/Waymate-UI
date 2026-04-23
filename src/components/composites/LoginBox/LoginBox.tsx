import { Button } from "../../primitives/Button";
import { Card } from "../../primitives/Card";
import { Divider } from "../../primitives/Divider";
import { Input } from "../../primitives/Input";
import { TextLink } from "../../primitives/TextLink";
import { GoogleIcon } from "../../icons/GoogleIcon";
import { MailIcon } from "../../icons/MailIcon";
import { LockIcon } from "../../icons/LockIcon";
import logo from "../../../assets/logo_light_mode.png";
import "./LoginBox.css";

export type LoginBoxProps = {
    onLoginClick?: () => void;
    onGoogleLoginClick?: () => void;
    onForgotPasswordClick?: () => void;
    onCreateAccountClick?: () => void;
};

export function LoginBox({
    onLoginClick,
    onGoogleLoginClick,
    onForgotPasswordClick,
    onCreateAccountClick,
}: LoginBoxProps) {
    return (
        <Card>
            <div className="login-box">
                <div className="login-box__header">
                    <img
                        src={logo}
                        alt="WayMate logo"
                        className="login-box__logo"
                    />

                    <h2
                        font-family="Inter"
                        className="login-box__title"
                    >
                        Login to your account
                    </h2>
                </div>

                <div className="login-box__form">
                    <Input
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                        leftIcon={<MailIcon />}
                    />

                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        leftIcon={<LockIcon />}
                    />

                    <div className="login-box__forgot">
                        <TextLink
                            variant="muted"
                            onClick={onForgotPasswordClick}
                        >
                            Forgot your password?
                        </TextLink>
                    </div>

                    <Button
                        fullWidth
                        onClick={onLoginClick}
                    >
                        Login
                    </Button>
                </div>

                <Divider label="or" />

                <Button
                    variant="secondary"
                    fullWidth
                    onClick={onGoogleLoginClick}
                >
                    <>
                        <span>Login with Google</span>
                        <GoogleIcon />
                    </>
                </Button>

                <div className="login-box__footer">
                    <span className="login-box__footer-text">
                        Don&apos;t have an account?
                    </span>

                    <TextLink onClick={onCreateAccountClick}>
                        Create account
                    </TextLink>
                </div>
            </div>
        </Card>
    );
}

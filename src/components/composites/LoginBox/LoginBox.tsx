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

export type LoginBoxLabels = {
    title?: string;
    emailLabel?: string;
    emailPlaceholder?: string;
    passwordLabel?: string;
    passwordPlaceholder?: string;
    forgotPassword?: string;
    loginButton?: string;
    loginWithGoogle?: string;
    or?: string;
    noAccount?: string;
    createAccount?: string;
};

export type LoginBoxProps = {
    onLoginClick?: () => void;
    onGoogleLoginClick?: () => void;
    onForgotPasswordClick?: () => void;
    onCreateAccountClick?: () => void;
    labels?: LoginBoxLabels;
};

export function LoginBox({
    onLoginClick,
    onGoogleLoginClick,
    onForgotPasswordClick,
    onCreateAccountClick,
    labels,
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
                    <h2 className="login-box__title">
                        {labels?.title ?? "Login to your account"}
                    </h2>
                </div>

                <div className="login-box__form">
                    <Input
                        label={labels?.emailLabel ?? "Email"}
                        type="email"
                        name="waymate-login-email"
                        autoComplete="off"
                        placeholder={
                            labels?.emailPlaceholder ?? "Enter your email"
                        }
                        leftIcon={<MailIcon />}
                    />

                    <Input
                        label={labels?.passwordLabel ?? "Password"}
                        type="password"
                        name="waymate-login-password"
                        autoComplete="new-password"
                        placeholder={
                            labels?.passwordPlaceholder ?? "Enter your password"
                        }
                        leftIcon={<LockIcon />}
                    />

                    <div className="login-box__forgot">
                        <TextLink
                            variant="muted"
                            onClick={onForgotPasswordClick}
                        >
                            {labels?.forgotPassword ?? "Forgot your password?"}
                        </TextLink>
                    </div>

                    <Button
                        fullWidth
                        onClick={onLoginClick}
                    >
                        {labels?.loginButton ?? "Login"}
                    </Button>
                </div>

                <Divider label={labels?.or ?? "or"} />

                <Button
                    variant="secondary"
                    fullWidth
                    onClick={onGoogleLoginClick}
                >
                    <>
                        <span>
                            {labels?.loginWithGoogle ?? "Login with Google"}
                        </span>
                        <GoogleIcon />
                    </>
                </Button>

                <div className="login-box__footer">
                    <span className="login-box__footer-text">
                        {labels?.noAccount ?? "Don't have an account?"}
                    </span>
                    <TextLink onClick={onCreateAccountClick}>
                        {labels?.createAccount ?? "Create account"}
                    </TextLink>
                </div>
            </div>
        </Card>
    );
}

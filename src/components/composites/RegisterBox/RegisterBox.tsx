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

export type RegisterBoxLabels = {
    title?: string;
    fullNamePlaceholder?: string;
    emailPlaceholder?: string;
    passwordPlaceholder?: string;
    confirmPasswordPlaceholder?: string;
    createAccountButton?: string;
    continueWithGoogle?: string;
    or?: string;
    alreadyHaveAccount?: string;
    login?: string;
};

export type RegisterBoxProps = {
    onCreateAccountClick?: () => void;
    onGoogleRegisterClick?: () => void;
    onLoginClick?: () => void;
    labels?: RegisterBoxLabels;
};

export function RegisterBox({
    onCreateAccountClick,
    onGoogleRegisterClick,
    onLoginClick,
    labels,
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
                    <h2 className="register-box__title">
                        {labels?.title ?? "Create account"}
                    </h2>
                </div>

                <div className="register-box__form">
                    <Input
                        type="text"
                        placeholder={labels?.fullNamePlaceholder ?? "Full name"}
                        leftIcon={<UserIcon />}
                    />
                    <Input
                        type="email"
                        placeholder={labels?.emailPlaceholder ?? "Email"}
                        leftIcon={<MailIcon />}
                    />
                    <Input
                        type="password"
                        placeholder={labels?.passwordPlaceholder ?? "Password"}
                        leftIcon={<LockIcon />}
                    />
                    <Input
                        type="password"
                        placeholder={
                            labels?.confirmPasswordPlaceholder ??
                            "Confirm password"
                        }
                        leftIcon={<LockIcon />}
                    />
                    <Button
                        fullWidth
                        onClick={onCreateAccountClick}
                    >
                        {labels?.createAccountButton ?? "Create account"}
                    </Button>
                </div>

                <Divider label={labels?.or ?? "or"} />

                <Button
                    variant="secondary"
                    fullWidth
                    onClick={onGoogleRegisterClick}
                >
                    <>
                        <span>
                            {labels?.continueWithGoogle ??
                                "Continue with Google"}
                        </span>
                        <GoogleIcon />
                    </>
                </Button>

                <div className="register-box__footer">
                    <span className="register-box__footer-text">
                        {labels?.alreadyHaveAccount ??
                            "Already have an account?"}
                    </span>
                    <TextLink onClick={onLoginClick}>
                        {labels?.login ?? "Login"}
                    </TextLink>
                </div>
            </div>
        </Card>
    );
}

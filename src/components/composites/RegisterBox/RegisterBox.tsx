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
    title: string;
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    createAccountButton: string;
    continueWithGoogle: string;
    or: string;
    alreadyHaveAccount: string;
    login: string;
};

export type RegisterBoxProps = {
    fullName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    message?: string;
    isSubmitting?: boolean;
    labels?: RegisterBoxLabels;
    onFullNameChange?: (value: string) => void;
    onEmailChange?: (value: string) => void;
    onPasswordChange?: (value: string) => void;
    onConfirmPasswordChange?: (value: string) => void;
    onCreateAccountClick?: () => void;
    onGoogleRegisterClick?: () => void;
    onLoginClick?: () => void;
};

export function RegisterBox({
    fullName,
    email,
    password,
    confirmPassword,
    message,
    isSubmitting,
    labels,
    onFullNameChange,
    onEmailChange,
    onPasswordChange,
    onConfirmPasswordChange,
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

                    <h2 className="register-box__title">
                        {labels?.title ?? "Create account"}
                    </h2>
                </div>

                <div className="register-box__form">
                    <Input
                        type="text"
                        value={fullName}
                        onChange={(event) =>
                            onFullNameChange?.(event.target.value)
                        }
                        placeholder={labels?.fullName ?? "Full name"}
                        leftIcon={<UserIcon />}
                    />

                    <Input
                        type="email"
                        value={email}
                        onChange={(event) =>
                            onEmailChange?.(event.target.value)
                        }
                        placeholder={labels?.email ?? "Email"}
                        leftIcon={<MailIcon />}
                    />

                    <Input
                        type="password"
                        value={password}
                        onChange={(event) =>
                            onPasswordChange?.(event.target.value)
                        }
                        placeholder={labels?.password ?? "Password"}
                        leftIcon={<LockIcon />}
                    />

                    <Input
                        type="password"
                        value={confirmPassword}
                        onChange={(event) =>
                            onConfirmPasswordChange?.(event.target.value)
                        }
                        placeholder={
                            labels?.confirmPassword ?? "Confirm password"
                        }
                        leftIcon={<LockIcon />}
                    />

                    {message && (
                        <p className="register-box__message">{message}</p>
                    )}

                    <Button
                        fullWidth
                        onClick={onCreateAccountClick}
                        disabled={isSubmitting}
                    >
                        {labels?.createAccountButton ?? "Create account"}
                    </Button>
                </div>

                <Divider label={labels?.or ?? "or"} />

                <Button
                    variant="secondary"
                    fullWidth
                    onClick={onGoogleRegisterClick}
                    disabled={isSubmitting}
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

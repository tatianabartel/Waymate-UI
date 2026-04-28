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
    fullNameError?: string;
    emailError?: string;
    passwordError?: string;
    confirmPasswordError?: string;
    message?: string;
    isSubmitting?: boolean;
    labels?: RegisterBoxLabels;
    onFullNameChange?: (value: string) => void;
    onEmailChange?: (value: string) => void;
    onPasswordChange?: (value: string) => void;
    onConfirmPasswordChange?: (value: string) => void;
    onSubmit?: () => void;
    onCreateAccountClick?: () => void;
    onGoogleRegisterClick?: () => void;
    onLoginClick?: () => void;
};

export function RegisterBox({
    fullName,
    email,
    password,
    confirmPassword,
    fullNameError,
    emailError,
    passwordError,
    confirmPasswordError,
    message,
    isSubmitting,
    labels,
    onFullNameChange,
    onEmailChange,
    onPasswordChange,
    onConfirmPasswordChange,
    onSubmit,
    onCreateAccountClick,
    onGoogleRegisterClick,
    onLoginClick,
}: RegisterBoxProps) {
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSubmit?.();
        onCreateAccountClick?.();
    };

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

                <form
                    className="register-box__form"
                    onSubmit={handleSubmit}
                >
                    <div className="register-box__field">
                        <Input
                            type="text"
                            name="waymate-register-name"
                            autoComplete="name"
                            value={fullName}
                            disabled={isSubmitting}
                            onChange={(event) =>
                                onFullNameChange?.(event.target.value)
                            }
                            placeholder={labels?.fullName ?? "Full name"}
                            leftIcon={<UserIcon />}
                        />
                        {fullNameError && (
                            <p className="register-box__message">
                                {fullNameError}
                            </p>
                        )}
                    </div>

                    <div className="register-box__field">
                        <Input
                            type="email"
                            name="waymate-register-email"
                            autoComplete="email"
                            value={email}
                            disabled={isSubmitting}
                            onChange={(event) =>
                                onEmailChange?.(event.target.value)
                            }
                            placeholder={labels?.email ?? "Email"}
                            leftIcon={<MailIcon />}
                        />
                        {emailError && (
                            <p className="register-box__message">
                                {emailError}
                            </p>
                        )}
                    </div>

                    <div className="register-box__field">
                        <Input
                            type="password"
                            name="waymate-register-password"
                            autoComplete="new-password"
                            value={password}
                            disabled={isSubmitting}
                            onChange={(event) =>
                                onPasswordChange?.(event.target.value)
                            }
                            placeholder={labels?.password ?? "Password"}
                            leftIcon={<LockIcon />}
                        />
                        {passwordError && (
                            <p className="register-box__message">
                                {passwordError}
                            </p>
                        )}
                    </div>

                    <div className="register-box__field">
                        <Input
                            type="password"
                            name="waymate-register-confirm-password"
                            autoComplete="new-password"
                            value={confirmPassword}
                            disabled={isSubmitting}
                            onChange={(event) =>
                                onConfirmPasswordChange?.(event.target.value)
                            }
                            placeholder={
                                labels?.confirmPassword ?? "Confirm password"
                            }
                            leftIcon={<LockIcon />}
                        />
                        {confirmPasswordError && (
                            <p className="register-box__message">
                                {confirmPasswordError}
                            </p>
                        )}
                    </div>

                    {message && (
                        <p className="register-box__message register-box__message--center">
                            {message}
                        </p>
                    )}

                    <Button
                        fullWidth
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {labels?.createAccountButton ?? "Create account"}
                    </Button>
                </form>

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

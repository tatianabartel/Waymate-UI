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
    email?: string;
    password?: string;
    emailError?: string;
    passwordError?: string;
    message?: string;
    isSubmitting?: boolean;
    onEmailChange?: (value: string) => void;
    onPasswordChange?: (value: string) => void;
    onSubmit?: () => void;
    onLoginClick?: () => void;
    onGoogleLoginClick?: () => void;
    onForgotPasswordClick?: () => void;
    onCreateAccountClick?: () => void;
    labels?: LoginBoxLabels;
};

export function LoginBox({
    email,
    password,
    emailError,
    passwordError,
    message,
    isSubmitting,
    onEmailChange,
    onPasswordChange,
    onSubmit,
    onLoginClick,
    onGoogleLoginClick,
    onForgotPasswordClick,
    onCreateAccountClick,
    labels,
}: LoginBoxProps) {
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSubmit?.();
        onLoginClick?.();
    };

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

                <form
                    className="login-box__form"
                    onSubmit={handleSubmit}
                >
                    <div className="login-box__field">
                        <Input
                            label={labels?.emailLabel ?? "Email"}
                            type="email"
                            name="waymate-login-email"
                            autoComplete="email"
                            placeholder={
                                labels?.emailPlaceholder ?? "Enter your email"
                            }
                            value={email}
                            disabled={isSubmitting}
                            onChange={(event) =>
                                onEmailChange?.(event.target.value)
                            }
                            leftIcon={<MailIcon />}
                        />
                        {emailError && (
                            <p className="login-box__message">{emailError}</p>
                        )}
                    </div>

                    <div className="login-box__field">
                        <Input
                            label={labels?.passwordLabel ?? "Password"}
                            type="password"
                            name="waymate-login-password"
                            autoComplete="current-password"
                            placeholder={
                                labels?.passwordPlaceholder ??
                                "Enter your password"
                            }
                            value={password}
                            disabled={isSubmitting}
                            onChange={(event) =>
                                onPasswordChange?.(event.target.value)
                            }
                            leftIcon={<LockIcon />}
                        />
                        {passwordError && (
                            <p className="login-box__message">
                                {passwordError}
                            </p>
                        )}
                    </div>

                    <div className="login-box__forgot">
                        <TextLink
                            variant="muted"
                            onClick={onForgotPasswordClick}
                        >
                            {labels?.forgotPassword ?? "Forgot your password?"}
                        </TextLink>
                    </div>

                    {message && (
                        <p className="login-box__message login-box__message--center">
                            {message}
                        </p>
                    )}

                    <Button
                        fullWidth
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {labels?.loginButton ?? "Login"}
                    </Button>
                </form>

                <Divider label={labels?.or ?? "or"} />

                <Button
                    variant="secondary"
                    fullWidth
                    onClick={onGoogleLoginClick}
                    disabled={isSubmitting}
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

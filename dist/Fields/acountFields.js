import { usernameFieldSchema } from "./acount/username";
import { passwordFieldSchema } from "./acount/password";
import { passwordConfirmFieldSchema } from "./acount/passwordConfirm";
import { oldPasswordFieldSchema } from "./acount/oldPassword";
import { newPasswordFieldSchema } from "./acount/newPassword";
import { otpFieldSchema } from "./acount/otp";
import { rememberMeFieldSchema } from "./acount/rememberMe";
import { profileImageFieldSchema } from "./acount/profileImage";
import { languageFieldSchema } from "./acount/language";
import { timezoneFieldSchema } from "./acount/timezone";
import { themeFieldSchema } from "./acount/theme";
import { roleFieldSchema } from "./acount/role";
import { permissionsFieldSchema } from "./acount/ permissions";
import { isActiveFieldSchema } from "./acount/isActive";
import { createdAtFieldSchema } from "./acount/createdAt";
import { updatedAtFieldSchema } from "./acount/updatedAt";
import { lastLoginFieldSchema } from "./acount/lastLogin";
import { loginAttemptsFieldSchema } from "./acount/loginAttempts";
import { accountStatusFieldSchema } from "./acount/accountStatus";
import { authProviderFieldSchema } from "./acount/authProvider";
import { deviceIdFieldSchema } from "./acount/deviceId";
import { sessionIdFieldSchema } from "./acount/sessionId";
export const acountFields = {
    username: usernameFieldSchema,
    password: passwordFieldSchema,
    passwordConfirm: passwordConfirmFieldSchema,
    oldPassword: oldPasswordFieldSchema,
    newPassword: newPasswordFieldSchema,
    otp: otpFieldSchema,
    rememberMe: rememberMeFieldSchema,
    profileImage: profileImageFieldSchema,
    language: languageFieldSchema,
    timezone: timezoneFieldSchema,
    theme: themeFieldSchema,
    role: roleFieldSchema,
    permissions: permissionsFieldSchema,
    isActive: isActiveFieldSchema,
    createdAt: createdAtFieldSchema,
    updatedAt: updatedAtFieldSchema,
    lastLogin: lastLoginFieldSchema,
    loginAttempts: loginAttemptsFieldSchema,
    accountStatus: accountStatusFieldSchema,
    authProvider: authProviderFieldSchema,
    deviceId: deviceIdFieldSchema,
    sessionId: sessionIdFieldSchema,
};

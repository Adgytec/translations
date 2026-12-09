// AUTO-GENERATED FILE — DO NOT EDIT

export interface I18nResources {
    "accounts/auth-action-errors": {
        "auth-client-not-exists": string;
        "auth-limit-exceeded": string;
        "code-mismatch": string;
        "code-expired": string;
        "auth-session-expired": string;
        "user-already-confirmed": string;
        "invalid-password": string;
        "not-authorized": string;
        "password-reset-required": string;
        "user-not-confirmed": string;
        "code-delivery-failed": string;
        "totp-enable-failed": string;
        "totp-not-configured": string;
        "alias-exists": string;
        "invalid-parameter": string;
        forbidden: string;
        "too-many-failed-attempts": string;
        "passkey-cancelled": string;
        "passkey-not-supported": string;
    };
    "accounts/auth-card": {
        authStartHeading: string;
        authStartDescription: string;
        authConfirmHeading: string;
        authStartButton: string;
        authConfirmButton: string;
        authResendButton: string;
        authResendSuccess: string;
        resendCooldown: {
            remaining_one: string;
            remaining_other: string;
        };
    };
    "accounts/core": {
        "edit-profile": string;
        "social-links": {
            heading: string;
            empty: string;
        };
        "user-info": string;
        appName: string;
        nav: {
            primaryAriaLabel: string;
            sections: {
                profile: string;
                security: string;
            };
            items: {
                profile: string;
                edit: string;
                email: string;
                password: string;
                mfa: string;
                passkeys: string;
            };
            openMenuAriaLabel: string;
            menuTooltip: string;
            openSettingsAriaLabel: string;
            settingsTooltip: string;
            accountMenuAriaLabel: string;
        };
        requireAuth: {
            eyebrow: string;
            heading: string;
            description: string;
            highlights: {
                email: string;
                passwordAndMfa: string;
                passkeys: string;
            };
            actionNote: string;
            signIn: string;
        };
        authActions: {
            signIn: string;
            signOut: string;
            copyIdToken: string;
            idTokenMissing: string;
            idTokenCopied: string;
            idTokenCopyFailed: string;
        };
    };
    "accounts/edit-profile": {
        title: string;
        description: string;
        avatar: {
            title: string;
            description: string;
            chooseButton: string;
            changeButton: string;
            uploadButton: string;
            clearButton: string;
            removeButton: string;
            uploadingProgressAriaLabel: string;
            uploadSuccess: string;
            removedSuccess: string;
            invalidFileType: string;
            deleteModal: {
                title: string;
                confirmDescription: string;
                cancel: string;
                remove: string;
            };
        };
        details: {
            title: string;
            description: string;
            nameDescription: string;
            dobDescription: string;
            aboutPlaceholder: string;
            saveButton: string;
            updatedSuccess: string;
        };
    };
    "accounts/security": {
        common: {
            loading: string;
            retry: string;
            cancel: string;
            remove: string;
            copied: string;
            showField: string;
            hideField: string;
        };
        routes: {
            titles: {
                email: string;
                password: string;
                mfa: string;
                passkeys: string;
            };
        };
        email: {
            title: string;
            description: string;
            loading: string;
            status: {
                noEmail: string;
                verified: string;
                unverified: string;
                ready: string;
                verificationRequired: string;
            };
            passwordlessHeading: string;
            verifiedDescription: string;
            unverifiedDescription: string;
            missingEmailDescription: string;
            fieldLabel: string;
            fieldPlaceholder: string;
            sendCode: string;
            codePromptWithDestination: string;
            codePromptGeneric: string;
            codePlaceholder: string;
            verifyEmail: string;
            resendCode: string;
            codeSentWithDestination: string;
            codeSentGeneric: string;
            verifiedSuccess: string;
        };
        password: {
            title: string;
            description: string;
            oldPasswordLabel: string;
            newPasswordLabel: string;
            newPasswordDescription: string;
            confirmPasswordLabel: string;
            submit: string;
            updatedSuccess: string;
        };
        mfa: {
            title: string;
            description: string;
            loading: string;
            status: {
                off: string;
                preferred: string;
                active_one: string;
                active_other: string;
            };
            types: {
                EMAIL: string;
                TOTP: string;
                SMS: string;
            };
            passwordlessNote: string;
            emailOtp: {
                heading: string;
                readyDescription: string;
                verifyFirstDescription: string;
                toggleAriaLabel: string;
            };
            totp: {
                heading: string;
                description: string;
                toggleAriaLabel: string;
                reconfigure: string;
                step1Title: string;
                step1Description: string;
                qrAlt: string;
                manualSecretLabel: string;
                copyKey: string;
                setupUriLabel: string;
                copyUri: string;
                step2Title: string;
                codeLabel: string;
                codePlaceholder: string;
                verifyAndEnable: string;
                enabledSuccess: string;
            };
            preferred: {
                label: string;
                description: string;
            };
            preferencesUpdatedSuccess: string;
        };
        passkeys: {
            title: string;
            description: string;
            loading: string;
            count_one: string;
            count_other: string;
            intro: string;
            addButton: string;
            emptyDescription: string;
            listAriaLabel: string;
            defaultTitle: string;
            addedMeta: string;
            idMeta: string;
            defaultMeta: string;
            removeTooltip: string;
            removeAriaLabel: string;
            deleteModal: {
                title: string;
                confirmDescription: string;
                fallbackName: string;
            };
            removedSuccess: string;
        };
    };
    "accounts/user-action-errors": {
        "user-not-found": string;
    };
    "common/do-auth": {
        heading: string;
    };
    "common/errors/base": {
        "invalid-signed-url": string;
        "invalid-jwt": string;
        "invalid-id": string;
        "validation-failed": string;
        "permission-denied": string;
        "workspace-not-found": string;
        "limit-reached": string;
        "media-too-large": string;
        "duplicate-media-id": string;
        "workspace-forbidden": string;
        "actor-forbidden": string;
        "actor-not-in-workspace": string;
        "unsupported-auth-scheme": string;
        "invalid-auth-header": string;
        "module-not-in-workspace": string;
        "route-not-found": string;
        "method-not-allowed": string;
        "network-error": string;
        "unexpected-error": string;
        "zod-error": string;
        "malformed-response-body": string;
        "malformed-json-from-server": string;
        "invalid-response-shape": string;
        "unknown-server-error": string;
        "internal-server-error": string;
        "invalid-request-body": string;
        "unknown-field-in-request-body": string;
        "request-body-too-large": string;
        "empty-request-body": string;
    };
    "common/errors/forms": {
        validation_nil: string;
        validation_empty: string;
        validation_date_invalid: string;
        validation_date_too_early: string;
        validation_date_too_late: string;
        validation_date_out_of_range: string;
        validation_length_too_long: string;
        validation_length_too_short: string;
        validation_length_invalid: string;
        validation_length_out_of_range: string;
        validation_length_empty_required: string;
        validation_key_wrong_type: string;
        validation_key_missing: string;
        validation_key_unexpected: string;
        validation_min_greater_equal_than_required: string;
        validation_max_less_equal_than_required: string;
        validation_min_greater_than_required: string;
        validation_max_less_than_required: string;
        validation_required: string;
        validation_nil_or_not_empty_required: string;
        validation_in_invalid: string;
        validation_match_invalid: string;
        validation_multiple_of_invalid: string;
        validation_not_in_invalid: string;
        validation_not_nil_required: string;
        validation_is_email: string;
        validation_is_url: string;
        validation_is_request_url: string;
        validation_request_is_request_uri: string;
        validation_is_alpha: string;
        validation_is_digit: string;
        validation_is_alphanumeric: string;
        validation_is_utf_letter: string;
        validation_is_utf_digit: string;
        "validation_is utf_letter_numeric": string;
        validation_is_utf_numeric: string;
        validation_is_lower_case: string;
        validation_is_upper_case: string;
        validation_is_hexadecimal: string;
        validation_is_hex_color: string;
        validation_is_rgb_color: string;
        validation_is_int: string;
        validation_is_float: string;
        validation_is_uuid_v3: string;
        validation_is_uuid_v4: string;
        validation_is_uuid_v5: string;
        validation_is_uuid: string;
        validation_is_credit_card: string;
        validation_is_isbn_10: string;
        validation_is_isbn_13: string;
        validation_is_isbn: string;
        validation_is_json: string;
        validation_is_ascii: string;
        validation_is_printable_ascii: string;
        validation_is_multibyte: string;
        validation_is_full_width: string;
        validation_is_half_width: string;
        validation_is_variable_width: string;
        validation_is_base64: string;
        validation_is_data_uri: string;
        validation_is_e164_number: string;
        validation_is_country_code_2_letter: string;
        validation_is_country_code_3_letter: string;
        validation_is_currency_code: string;
        validation_is_dial_string: string;
        validation_is_mac_address: string;
        validation_is_ip: string;
        validation_is_ipv4: string;
        validation_is_ipv6: string;
        validation_is_sub_domain: string;
        validation_is_domain: string;
        validation_is_dns_name: string;
        validation_is_host: string;
        validation_is_port: string;
        validation_is_mongo_id: string;
        validation_is_latitude: string;
        validation_is_longitude: string;
        validation_is_ssn: string;
        validation_is_semver: string;
        "unknown-error": string;
        invalid_type: string;
        too_big: string;
        too_small: string;
        date_too_big: string;
        date_too_small: string;
        string_too_long: string;
        string_too_short: string;
        invalid_format: string;
        not_multiple_of: string;
        unrecognized_keys: string;
        invalid_union: string;
        invalid_key: string;
        invalid_element: string;
        invalid_value: string;
        custom: string;
    };
    "common/labels": {
        email: string;
        code: string;
        back: string;
        signout: string;
        name: string;
        about: string;
        dob: string;
    };
    "common/settings": {
        heading: string;
        theme: {
            heading: string;
            description: string;
            mode: {
                heading: string;
                system: string;
                light: string;
                dark: string;
            };
            contrast: string;
            variant: string;
            colors: string;
            customColor: string;
        };
        language: {
            heading: string;
            description: string;
            selection: {
                en: string;
                fr: string;
            };
        };
    };
}

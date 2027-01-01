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
        overview: {
            personalDetails: string;
            memberSince: string;
            addDateOfBirth: string;
            addAbout: string;
            showMore: string;
            showLess: string;
            changePassword: string;
            statusUnavailable: string;
        };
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
            breadcrumbsAriaLabel: string;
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
        routes: {
            titles: {
                notFound: string;
            };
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
            uploadPhoto: string;
            editButton: string;
            saveButton: string;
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
            discardButton: string;
            saveButton: string;
            updatedSuccess: string;
            namePlaceholder: string;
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
            verifyButton: string;
            verifyReason: string;
            uses: {
                heading: string;
                signIn: string;
                mfa: string;
            };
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
            oldPasswordPlaceholder: string;
            newPasswordPlaceholder: string;
            confirmPasswordPlaceholder: string;
            rules: string;
            oldPasswordIncorrect: string;
            mismatch: string;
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
                on: string;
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
                none: string;
            };
            preferencesUpdatedSuccess: string;
            heading: string;
            intro: string;
            noPasswordless: string;
            updatedSuccess: string;
            methods: {
                email: string;
                emailDescription: string;
                emailUnverified: string;
                openEmail: string;
                app: string;
                appDescription: string;
                setUpAgain: string;
            };
            app: {
                setUp: string;
                scan: string;
                qrAlt: string;
                codeLabel: string;
                codeInvalid: string;
                verify: string;
                success: string;
                codeIncorrect: string;
            };
            first: {
                label: string;
                none: string;
            };
            turnOff: {
                heading: string;
                description: string;
                confirm: string;
            };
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
                effect: string;
                onDevice: string;
            };
            removedSuccess: string;
            heading: string;
            how: string;
            mfaNote: string;
            openMfa: string;
        };
    };
    "accounts/user-action-errors": {
        "user-not-found": string;
    };
    "common/app": {
        navigation: {
            open: string;
            menu: string;
            breadcrumbs: string;
        };
        account: {
            menu: string;
            profile: string;
        };
        signIn: {
            eyebrow: string;
            note: string;
            button: string;
        };
        sortOrder: {
            label: string;
            newest: string;
            oldest: string;
            az: string;
            za: string;
        };
        notFound: {
            title: string;
            description: string;
            home: string;
            goBack: string;
        };
    };
    "common/constraints": {
        "max-user-groups": string;
        "max-user-group-users": string;
        "max-user-group-roles": string;
        "max-blogs": string;
        "max-blog-media": string;
        "max-collection-items": string;
    };
    "common/content": {
        openFile: string;
        fileNotReady: string;
        player: {
            play: string;
            pause: string;
            replay: string;
            retry: string;
            mute: string;
            unmute: string;
            seek: string;
            elapsed: string;
            duration: string;
            volume: string;
            loading: string;
            error: string;
            fullScreen: string;
            settings: string;
            speed: string;
            quality: string;
            auto: string;
            autoQuality: string;
        };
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
        "permission-denied_labelled": string;
        "workspace-not-found": string;
        "limit-reached": string;
        "limit-reached_labelled": string;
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
        moreActions: string;
        cancel: string;
        close: string;
        save: string;
        retry: string;
    };
    "common/permissions": {
        "invite-user": string;
        "revoke-user-invite": string;
        "list-user-invites-for-user": string;
        "list-user-invites": string;
        "list-users": string;
        "get-user": string;
        "remove-user": string;
        "disable-user": string;
        "enable-user": string;
        "list-user-assigned-user-groups": string;
        "create-user-group": string;
        "update-user-group": string;
        "get-user-group": string;
        "delete-user-group": string;
        "list-user-groups": string;
        "add-user-to-user-group": string;
        "remove-user-from-user-group": string;
        "list-user-group-users": string;
        "create-role": string;
        "update-role": string;
        "get-role": string;
        "delete-role": string;
        "list-roles": string;
        "assign-role-to-user-group": string;
        "remove-role-from-user-group": string;
        "update-user-group-assigned-role-details": string;
        "list-user-group-assigned-roles": string;
        "list-role-assigned-user-groups": string;
        "create-credential": string;
        "update-credential": string;
        "get-credential": string;
        "delete-credential": string;
        "list-credentials": string;
        "assign-role-to-credential": string;
        "remove-role-from-credential": string;
        "list-credential-assigned-roles": string;
        "list-role-assigned-credentials": string;
        "create-policy": string;
        "update-policy": string;
        "get-policy-details": string;
        "delete-policy": string;
        "list-policies": string;
        "assign-policy-to-role": string;
        "remove-policy-from-role": string;
        "update-role-assigned-policy-details": string;
        "list-role-assigned-policies": string;
        "assign-permission-to-policy": string;
        "remove-permission-from-policy": string;
        "update-policy-assigned-permission-details": string;
        "list-policy-assigned-permissions": string;
        "list-policies-with-permission": string;
        "add-policy-permission-rule": string;
        "remove-policy-permission-rule": string;
        "list-policy-permission-rules": string;
        "get-media-item": string;
        "trigger-media-item-processing": string;
        "list-cors-origins": string;
        "create-cors-origin": string;
        "delete-cors-origin": string;
        "list-platform-scoped-modules": string;
        "list-workspace-scoped-modules": string;
        "list-module-constraints": string;
        "list-module-permissions": string;
        "get-user-profile": string;
        "create-user": string;
        "update-user-profile": string;
        "delete-user-profile": string;
        "create-workspace": string;
        "list-workspaces": string;
        "update-workspace": string;
        "add-workspace-module-constraint": string;
        "change-workspace-root-user": string;
        "add-module-to-workspace": string;
        "remove-module-from-workspace": string;
        "list-workspace-modules": string;
        "list-workspace-module-constraints": string;
        "get-workspace": string;
        "list-spaces": string;
        "get-space": string;
        "create-space": string;
        "update-space": string;
        "delete-space": string;
        "list-collections": string;
        "get-collection": string;
        "create-collection": string;
        "update-collection": string;
        "update-collection-allowed-types": string;
        "delete-collection": string;
        "list-collection-items": string;
        "create-collection-items": string;
        "update-collection-item": string;
        "delete-collection-item": string;
        "list-datasets": string;
        "get-dataset": string;
        "create-dataset": string;
        "update-dataset": string;
        "delete-dataset": string;
        "list-dataset-entries": string;
        "get-dataset-entry": string;
        "create-dataset-entry": string;
        "update-dataset-entry": string;
        "delete-dataset-entry": string;
        "list-blogs": string;
        "get-blog": string;
        "create-blog": string;
        "update-blog": string;
        "delete-blog": string;
        "publish-blog": string;
        "list-published-blogs": string;
        "get-published-blog": string;
        "list-scheduled-blogs": string;
        "list-tag-suggestions": string;
        "create-tag-suggestion": string;
        "delete-tag-suggestion": string;
        "list-deleted-records": string;
        "list-updated-records": string;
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
    "iam/action-errors": {
        "name-already-exists": string;
        "user-group-not-found": string;
        "role-not-found": string;
        "user-group-assigned-role-not-found": string;
        "credential-not-found": string;
        "policy-not-found": string;
        "role-assigned-policy-not-found": string;
        "permission-not-found": string;
        "permission-not-supported-by-workspace": string;
        "policy-permission-limit-reached": string;
        "missing-resource-identifier": string;
        "unknown-resource-identifier": string;
        "duplicate-resource-identifier": string;
        "user-invite-not-found": string;
        "user-invite-is-expired": string;
        "user-invite-already-accepted": string;
        "user-invite-cooldown-active": string;
        "user-already-invited": string;
        "user-already-in-workspace": string;
        "user-disabled": string;
        "user-invite-not-for-user": string;
        "already-assigned": string;
        "workspace-root-user": string;
    };
    "iam/core": {
        "user-info": string;
        appName: string;
        retry: string;
        nav: {
            primaryAriaLabel: string;
            sections: {
                general: string;
                platform: string;
                workspaces: string;
            };
            items: {
                home: string;
                invites: string;
                workspace: string;
                userGroup: string;
                credential: string;
                role: string;
                policy: string;
                module: string;
                allWorkspaces: string;
                overview: string;
            };
            openMenuAriaLabel: string;
            menuTooltip: string;
            openSettingsAriaLabel: string;
            settingsTooltip: string;
            accountMenuAriaLabel: string;
            accountProfile: string;
            breadcrumbsAriaLabel: string;
            showMore: string;
            showMoreFailed: string;
        };
        routes: {
            titles: {
                home: string;
                invites: string;
                workspace: string;
                users: string;
                userInvites: string;
                userDetail: string;
                userGroups: string;
                userGroup: string;
                credentials: string;
                credential: string;
                roles: string;
                role: string;
                policies: string;
                policy: string;
                notFound: string;
            };
        };
        requireAuth: {
            eyebrow: string;
            heading: string;
            description: string;
            highlights: {
                identity: string;
                access: string;
                preferences: string;
            };
            actionNote: string;
            signIn: string;
        };
        invites: {
            title: string;
            description: string;
            loading: string;
            emptyTitle: string;
            emptyDescription: string;
            accept: string;
            open: string;
            expired: string;
            acceptedSuccess: string;
            order: {
                label: string;
                newest: string;
                oldest: string;
            };
            meta: {
                accepted: string;
                expires: string;
                expired: string;
            };
            pending: string;
            invitedBy: string;
            expiresIn: string;
            accepted: string;
            date: string;
            confirmTitle: string;
            confirmBody: string;
        };
        workspaces: {
            subtitle: string;
            loading: string;
            errors: {
                "workspace-not-found": string;
                "module-not-found": string;
            };
            details: {
                title: string;
                overview: string;
                overviewSubtitle: string;
                noDescription: string;
                createdLabel: string;
                createdAt: string;
                metricsAriaLabel: string;
                users: string;
                groups: string;
                roles: string;
                policies: string;
                count: string;
                id: string;
                copyId: string;
                idCopied: string;
                copyFailed: string;
                showMore: string;
                showLess: string;
            };
            edit: {
                button: string;
                title: string;
                subtitle: string;
                nameLabel: string;
                descriptionLabel: string;
                saved: string;
                namePlaceholder: string;
                descriptionPlaceholder: string;
            };
            cover: {
                button: string;
                title: string;
                description: string;
                chooseButton: string;
                changeButton: string;
                uploadButton: string;
                clearButton: string;
                uploading: string;
                uploadSuccess: string;
                invalidFileType: string;
                edit: string;
                upload: string;
                save: string;
                uploaded: string;
                remove: string;
                removed: string;
                removeTitle: string;
                removeBody: string;
            };
            root: {
                title: string;
                subtitle: string;
            };
            modules: {
                title: string;
                enabled: string;
                enabledSubtitle: string;
                emptyTitle: string;
                emptyDescription: string;
                platformTitle: string;
                platformSubtitle: string;
                platformEmptyTitle: string;
                platformEmptyDescription: string;
                inspect: string;
                moduleId: string;
                sectionsAriaLabel: string;
                orderLabel: string;
                order: {
                    desc: string;
                    asc: string;
                    keyDesc: string;
                    keyAsc: string;
                };
                permissionsTitle: string;
                searchPermissions: string;
                searchPlaceholder: string;
                clearSearch: string;
                noPermissionsTitle: string;
                noMatchingPermissionsTitle: string;
                noMatchingPermissions: string;
                noPermissionsDescription: string;
                keyDisplayLabel: string;
                permissionInfoAriaLabel: string;
                permissionDetailsTooltip: string;
                permissionKeyLabel: string;
                permissionCodeLabel: string;
                resourcesLabel: string;
                noRequiredResources: string;
                constraintsTitle: string;
                noConstraintsTitle: string;
                noConstraintsDescription: string;
                limitDisplay: string;
                constraintInfoAriaLabel: string;
                constraintDetailsTooltip: string;
                constraintKeyLabel: string;
                constraintCodeLabel: string;
                activeLimitLabel: string;
                noLimit: string;
                copyKeyAriaLabel: string;
                copyKeyTooltip: string;
                keyCopied: string;
                keyCopyFailed: string;
                copyCodeAriaLabel: string;
                copyCodeTooltip: string;
                codeCopied: string;
                codeCopyFailed: string;
                permissionPoliciesAriaLabel: string;
                permissionPoliciesTooltip: string;
                count: string;
                countMore: string;
            };
        };
        users: {
            loading: string;
            errors: {
                "user-not-found": string;
                "user-already-exists": string;
            };
            list: {
                searchLabel: string;
                searchByLabel: string;
                searchBy: {
                    name: string;
                    email: string;
                };
                statusLabel: string;
                status: {
                    all: string;
                    disabled: string;
                };
                orderLabel: string;
                order: {
                    newest: string;
                    oldest: string;
                    az: string;
                    za: string;
                };
                empty: string;
                addedOn: string;
                disabledOn: string;
                searchByName: string;
            };
            invite: {
                button: string;
                title: string;
                submit: string;
                activeForLabel: string;
                sent: string;
                namePlaceholder: string;
                emailPlaceholder: string;
                activeForPlaceholder: string;
                validForLabel: string;
                units: {
                    minutes: string;
                    hours: string;
                    days: string;
                };
                durationRange: string;
                durationLabel: string;
            };
            invites: {
                tab: string;
                searchLabel: string;
                empty: string;
                revoke: string;
                revoked: string;
                confirmTitle: string;
                confirmBody: string;
                details: {
                    title: string;
                    invitedAt: string;
                    acceptedAt: string;
                    expiresAt: string;
                    expiredAt: string;
                    invitedBy: string;
                };
            };
            detail: {
                date: string;
                createdLabel: string;
                statusActive: string;
                statusDisabled: string;
                enable: string;
                disable: string;
                remove: string;
                enabledSuccess: string;
                disabledSuccess: string;
                removedSuccess: string;
                confirmTitle: string;
                confirmBody: string;
                paneTitle: string;
                groupsTab: string;
            };
            filters: {
                title: string;
                apply: string;
                clear: string;
                tag: string;
            };
        };
        userGroups: {
            fields: {
                description: string;
                descriptionPlaceholder: string;
                namePlaceholder: string;
            };
            create: {
                button: string;
                title: string;
                submit: string;
                success: string;
            };
            list: {
                searchLabel: string;
                empty: string;
            };
            detail: {
                summary: string;
                membersTab: string;
                rolesTab: string;
            };
            edit: {
                button: string;
                title: string;
                success: string;
            };
            delete: {
                button: string;
                success: string;
                confirmTitle: string;
                confirmBody: string;
            };
            members: {
                tab: string;
                add: string;
                submit: string;
                added: string;
                removed: string;
                search: string;
                empty: string;
                confirmTitle: string;
                confirmBody: string;
            };
            roles: {
                assign: string;
                submit: string;
                assigned: string;
                updated: string;
                removed: string;
                search: string;
                none: string;
                confirmTitle: string;
                confirmBody: string;
                step: string;
                submitDescribed: string;
                submitOptions: string;
            };
        };
        credentials: {
            title: string;
            neverExpires: string;
            expiresOn: string;
            expiredOn: string;
            enabled: string;
            disabled: string;
            fields: {
                namePlaceholder: string;
                expires: string;
                expiresAt: string;
            };
            create: {
                title: string;
                success: string;
            };
            list: {
                searchLabel: string;
                empty: string;
            };
            edit: {
                title: string;
                success: string;
            };
            delete: {
                success: string;
                confirmTitle: string;
                confirmBody: string;
            };
            secret: {
                label: string;
                show: string;
                hide: string;
                copy: string;
                copied: string;
                copyFailed: string;
            };
            roles: {
                confirmBody: string;
            };
            disable: {
                confirmTitle: string;
                confirmBody: string;
            };
        };
        roles: {
            namePlaceholder: string;
            summary: string;
            create: {
                button: string;
                title: string;
                success: string;
            };
            edit: {
                title: string;
            };
            delete: {
                success: string;
                confirmTitle: string;
                confirmBody: string;
            };
            policies: {
                assign: string;
                assigned: string;
                updated: string;
                removed: string;
                search: string;
                none: string;
                confirmTitle: string;
                confirmBody: string;
                step: string;
            };
            detail: {
                policiesTab: string;
            };
        };
        policies: {
            namePlaceholder: string;
            summary: string;
            create: {
                button: string;
                title: string;
                success: string;
            };
            edit: {
                title: string;
            };
            delete: {
                success: string;
                confirmTitle: string;
                confirmBody: string;
            };
            effect: {
                allow: string;
                deny: string;
            };
            permissions: {
                title: string;
                assign: string;
                assigned: string;
                updated: string;
                removed: string;
                search: string;
                none: string;
                noModules: string;
                effect: string;
                module: string;
                confirmTitle: string;
                confirmBody: string;
            };
            rules: {
                title: string;
                add: string;
                added: string;
                removed: string;
                none: string;
                notNeeded: string;
                unavailable: string;
                confirmTitle: string;
                confirmBody: string;
                wildcard: string;
                setAll: string;
                setAllField: string;
                create: string;
            };
            identifiers: {
                email: {
                    label: string;
                    placeholder: string;
                };
                userGroupName: {
                    label: string;
                };
                credentialName: {
                    label: string;
                };
                roleName: {
                    label: string;
                };
                policyName: {
                    label: string;
                };
                permissionKey: {
                    label: string;
                    placeholder: string;
                };
                workspaceID: {
                    label: string;
                    placeholder: string;
                };
                moduleID: {
                    label: string;
                    placeholder: string;
                };
                spaceName: {
                    label: string;
                    placeholder: string;
                };
                blogName: {
                    label: string;
                    placeholder: string;
                };
                collectionName: {
                    label: string;
                    placeholder: string;
                };
                datasetName: {
                    label: string;
                    placeholder: string;
                };
                name: {
                    label: string;
                    placeholder: string;
                };
                origin: {
                    label: string;
                    placeholder: string;
                };
            };
            assign: {
                permission: string;
                access: string;
                next: string;
                selected: string;
            };
            usage: {
                title: string;
                none: string;
            };
        };
        pane: {
            close: string;
            notFound: string;
        };
        home: {
            greeting: string;
            greetingNoName: string;
            workspaces: {
                title: string;
                search: string;
                loading: string;
                empty: string;
                noResults: string;
                orderLabel: string;
                order: {
                    newest: string;
                    oldest: string;
                    az: string;
                    za: string;
                };
                createdOn: string;
                emptyDescription: string;
                viewInvites: string;
            };
            platform: {
                description: string;
            };
        };
    };
    "platform/archive-action-errors": {
        "archive-record-not-found": string;
    };
    "platform/archive": {
        routes: {
            titles: {
                deleted: string;
                updated: string;
            };
        };
        title: string;
        description: string;
        tabs: {
            ariaLabel: string;
            deleted: string;
            updated: string;
        };
        filters: {
            table: string;
            actor: string;
            recordId: string;
            workspaceId: string;
            dates: string;
            orderLabel: string;
            order: {
                desc: string;
                asc: string;
            };
            apply: string;
            clear: string;
            invalidID: string;
            actorPlaceholder: string;
            recordIdPlaceholder: string;
            workspaceIdPlaceholder: string;
            title: string;
            tablePlaceholder: string;
            from: string;
            to: string;
        };
        entry: {
            actorId: string;
            media: string;
            changes: string;
            before: string;
            after: string;
            record: string;
            copy: string;
            copied: string;
            copyFailed: string;
            close: string;
            copyOf: string;
            details: string;
            actor: string;
            actorEmail: string;
            deletedAt: string;
            updatedAt: string;
            history: string;
            noChanges: string;
            empty: string;
            hidden: string;
            json: string;
        };
        removedUser: string;
        retry: string;
        empty: string;
        listAriaLabel: string;
        emptyArchive: string;
    };
    "platform/core": {
        "user-info": string;
        appName: string;
        nav: {
            primaryAriaLabel: string;
            items: {
                home: string;
                users: string;
                cors: string;
                modules: string;
                workspaces: string;
                user: string;
                module: string;
                workspace: string;
                media: string;
                archive: string;
            };
            openMenuAriaLabel: string;
            menuTooltip: string;
            openSettingsAriaLabel: string;
            settingsTooltip: string;
            accountMenuAriaLabel: string;
            accountProfile: string;
            breadcrumbsAriaLabel: string;
        };
        routes: {
            titles: {
                home: string;
                notFound: string;
            };
        };
        home: {
            welcome: string;
            welcomeUser: string;
            subtitle: string;
            sectionsTitle: string;
            quickActions: {
                newWorkspace: string;
                newUser: string;
                newCors: string;
            };
            cards: {
                workspaces: {
                    description: string;
                };
                users: {
                    description: string;
                };
                modules: {
                    description: string;
                };
                cors: {
                    description: string;
                };
                media: {
                    description: string;
                };
                archive: {
                    description: string;
                };
            };
            welcomeNoName: string;
            seeAll: string;
            newWorkspaces: {
                title: string;
                seeAll: string;
            };
            newUsers: {
                title: string;
                seeAll: string;
            };
        };
        requireAuth: {
            eyebrow: string;
            heading: string;
            description: string;
            highlights: {
                identity: string;
                workspaces: string;
                preferences: string;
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
    "platform/cors-action-errors": {
        "cors-origin-exists": string;
        "cors-origin-not-found": string;
    };
    "platform/cors": {
        routes: {
            titles: {
                list: string;
                "new": string;
            };
        };
        common: {
            loading: string;
            retry: string;
            cancel: string;
            delete: string;
        };
        list: {
            title: string;
            description: string;
            createButton: string;
            listAriaLabel: string;
            searchPlaceholder: string;
            searchAriaLabel: string;
            orderLabel: string;
            order: {
                desc: string;
                asc: string;
                originDesc: string;
                originAsc: string;
            };
            addedMeta: string;
            deleteActionAriaLabel: string;
            deleteActionTooltip: string;
            emptyTitle: string;
            emptyDescription: string;
            emptySearchTitle: string;
            emptySearchDescription: string;
            clearFilters: string;
            loadMore: string;
            deleteModal: {
                title: string;
                confirmDescription: string;
            };
            deletedSuccess: string;
            info: {
                action: string;
                title: string;
                origin: string;
                added: string;
                copy: string;
                copied: string;
                copyFailed: string;
            };
        };
        "new": {
            title: string;
            description: string;
            cardTitle: string;
            cardDescription: string;
            originLabel: string;
            originPlaceholder: string;
            originDescription: string;
            submitButton: string;
            createdSuccess: string;
        };
    };
    "platform/media-action-errors": {
        "media-item-not-found": string;
        "media-processing-not-allowed": string;
    };
    "platform/media": {
        routes: {
            titles: {
                lookup: string;
            };
        };
        common: {
            retry: string;
        };
        lookup: {
            title: string;
            description: string;
            idLabel: string;
            invalidID: string;
            submit: string;
            idPlaceholder: string;
        };
        item: {
            title: string;
            status: string;
            mimeType: string;
            size: string;
            maxSize: string;
            allowedTypes: string;
            created: string;
            lastProcessed: string;
            processingError: string;
            none: string;
            previewAlt: string;
            process: string;
            processingStarted: string;
            openFile: string;
            copyID: string;
            idCopied: string;
            idCopyFailed: string;
            processFrom: string;
            processTooOld: string;
            details: string;
            metadata: string;
            refresh: string;
            openOriginal: string;
            imageSizes: string;
            imageSize: {
                extraSmall: string;
                small: string;
                medium: string;
                large: string;
                extraLarge: string;
            };
        };
        status: {
            pending: string;
            "validation-failed": string;
            completed: string;
            processing: string;
            "processing-failed": string;
            "processing-completed": string;
        };
    };
    "platform/modules": {
        routes: {
            titles: {
                list: string;
                platform: string;
                workspace: string;
                permissions: string;
                constraints: string;
            };
        };
        common: {
            loading: string;
            retry: string;
            loadMore: string;
            close: string;
            orderLabel: string;
            order: {
                desc: string;
                asc: string;
            };
        };
        catalog: {
            title: string;
            description: string;
            tabsAriaLabel: string;
            tabs: {
                platform: string;
                workspace: string;
            };
            listAriaLabel: string;
            emptyTitle: string;
            emptyDescription: string;
        };
        detail: {
            title: string;
            tabsAriaLabel: string;
            tabs: {
                permissions: string;
                constraints: string;
            };
            permissions: {
                listAriaLabel: string;
                searchAriaLabel: string;
                searchPlaceholder: string;
                scopeLabel: string;
                scope: {
                    platform: string;
                    workspace: string;
                };
                order: {
                    keyDesc: string;
                    keyAsc: string;
                };
                keyDisplayLabel: string;
                codeLabel: string;
                keyLabel: string;
                copyKeyAriaLabel: string;
                copyKeyTooltip: string;
                keyCopied: string;
                keyCopyFailed: string;
                codeInputLabel: string;
                copyCodeAriaLabel: string;
                copyCodeTooltip: string;
                codeCopied: string;
                codeCopyFailed: string;
                resourcesLabel: string;
                noRequiredResources: string;
                infoActionAriaLabel: string;
                infoActionTooltip: string;
                emptyTitle: string;
                emptyDescription: string;
                emptySearchTitle: string;
                emptySearchDescription: string;
                clearSearch: string;
            };
            constraints: {
                listAriaLabel: string;
                keyDisplayLabel: string;
                codeLabel: string;
                keyLabel: string;
                copyKeyAriaLabel: string;
                copyKeyTooltip: string;
                keyCopied: string;
                keyCopyFailed: string;
                codeInputLabel: string;
                copyCodeAriaLabel: string;
                copyCodeTooltip: string;
                codeCopied: string;
                codeCopyFailed: string;
                infoActionAriaLabel: string;
                infoActionTooltip: string;
                emptyTitle: string;
                emptyDescription: string;
            };
        };
    };
    "platform/user-action-errors": {
        "user-not-found": string;
        "user-already-exists": string;
    };
    "platform/users": {
        routes: {
            titles: {
                list: string;
                "new": string;
                detail: string;
                edit: string;
            };
        };
        common: {
            loading: string;
            retry: string;
            cancel: string;
            remove: string;
            notAvailable: string;
        };
        list: {
            title: string;
            description: string;
            createButton: string;
            listAriaLabel: string;
            searchPlaceholder: string;
            searchAriaLabel: string;
            searchByLabel: string;
            searchBy: {
                name: string;
                email: string;
            };
            orderLabel: string;
            order: {
                desc: string;
                asc: string;
                nameDesc: string;
                nameAsc: string;
                emailDesc: string;
                emailAsc: string;
            };
            emptyTitle: string;
            emptyDescription: string;
            emptySearchTitle: string;
            emptySearchDescription: string;
            clearFilters: string;
            loadMore: string;
            joinedMeta: string;
            searchByName: string;
            searchByEmail: string;
        };
        "new": {
            title: string;
            description: string;
            cardTitle: string;
            cardDescription: string;
            emailDescription: string;
            nameDescription: string;
            submitButton: string;
            createdSuccess: string;
            emailPlaceholder: string;
            namePlaceholder: string;
        };
        detail: {
            editButton: string;
            infoHeading: string;
            joinedLabel: string;
            title: string;
            personalDetails: string;
            showMore: string;
            showLess: string;
        };
        edit: {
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
                namePlaceholder: string;
            };
        };
    };
    "platform/workspaces": {
        title: string;
        search: string;
        empty: string;
        loading: string;
        retry: string;
        more: string;
        cancel: string;
        routes: {
            titles: {
                list: string;
                create: string;
                detail: string;
                modules: string;
                manageModule: string;
                enableModule: string;
            };
        };
        list: {
            description: string;
            emptyTitle: string;
            emptyDescription: string;
            emptySearchTitle: string;
            emptySearchDescription: string;
            createdMeta: string;
        };
        create: {
            title: string;
            subtitle: string;
            createdSuccess: string;
            detailsDescription: string;
            rootDescription: string;
            uploadingCoverTitle: string;
            uploadingCoverDescription: string;
            uploadingCover: string;
            description: string;
            cover: string;
            retryCover: string;
            skipCover: string;
            namePlaceholder: string;
            descriptionPlaceholder: string;
            coverTitle: string;
            coverHint: string;
            changeCover: string;
            removeCover: string;
            coverPreview: string;
            nameDescription: string;
            preview: string;
            previewName: string;
            change: string;
            remove: string;
            tryAgain: string;
            continueWithoutCover: string;
            coverFailed: string;
        };
        details: {
            title: string;
            subtitle: string;
            noDescription: string;
            created: string;
            date: string;
            count: string;
            users: string;
            groups: string;
            roles: string;
            policies: string;
            workspace: string;
            id: string;
            copyId: string;
            idCopied: string;
            copyFailed: string;
            showMore: string;
            showLess: string;
        };
        root: {
            title: string;
            description: string;
            submit: string;
            saved: string;
            namePlaceholder: string;
            emailPlaceholder: string;
            confirm: string;
            sameUser: string;
            nameDescription: string;
        };
        modules: {
            title: string;
            enabled: string;
            enabledShort: string;
            enabledDescription: string;
            enabledRowHint: string;
            enabledSuccess: string;
            available: string;
            availableShort: string;
            availableDescription: string;
            availableRowHint: string;
            filterLabel: string;
            browseAvailable: string;
            emptyEnabled: string;
            emptyEnabledDescription: string;
            emptyAvailable: string;
            emptyAvailableDescription: string;
            manage: string;
            enable: string;
            enableSubtitle: string;
            disable: string;
            confirmDisable: string;
            disableEffect: string;
            removedSuccess: string;
            constraints: string;
            constraintsCount: string;
            noConstraints: string;
            noConstraintsDescription: string;
            noConstraintsToEnable: string;
            limit: string;
            setLimit: string;
            noLimit: string;
            unlimitedHint: string;
            save: string;
            saved: string;
            invalidLimit: string;
            moduleId: string;
            limitPlaceholder: string;
            alreadyEnabled: string;
            alreadyEnabledDescription: string;
            module: string;
            saveLimits: string;
            limitsSaved: string;
            limitFailed: string;
            chooseLimit: string;
            confirmRemove: string;
            removeEffect: string;
            count: string;
            countMore: string;
        };
        order: {
            label: string;
            newest: string;
            oldest: string;
            nameAsc: string;
            nameDesc: string;
        };
    };
    "studio/action-errors": {
        "name-already-exists": string;
        "space-not-found": string;
        "space-not-empty": string;
        "limit-reached": string;
        "collection-not-found": string;
        "item-type-not-allowed": string;
        "collection-item-not-found": string;
        "dataset-not-found": string;
        "schema-structure-changed": string;
        "entry-not-found": string;
        "entry-update-not-allowed": string;
        "entry-changed": string;
        "blog-not-found": string;
        "title-already-exists": string;
        "blog-already-published": string;
        "blog-not-published": string;
        "tag-suggestion-exists": string;
        "tag-suggestion-not-found": string;
        "blog-media-changed": string;
        "media-type-conflict": string;
        "too-many-new-files": string;
    };
    "studio/core": {
        appName: string;
        "user-info": string;
        retry: string;
        nav: {
            primaryAriaLabel: string;
            sections: {
                general: string;
                workspaces: string;
                spaces: string;
                platform: string;
            };
            items: {
                home: string;
                spaces: string;
                allSpaces: string;
                spaceOverview: string;
                workspace: string;
                space: string;
                collection: string;
                allWorkspaces: string;
                dataset: string;
                platformWorkspaces: string;
                blog: string;
            };
            openMenuAriaLabel: string;
            menuTooltip: string;
            openSettingsAriaLabel: string;
            settingsTooltip: string;
            accountMenuAriaLabel: string;
            accountProfile: string;
            breadcrumbsAriaLabel: string;
            showMore: string;
            showMoreFailed: string;
        };
        routes: {
            titles: {
                home: string;
                spaces: string;
                space: string;
                collection: string;
                collections: string;
                datasets: string;
                newDataset: string;
                editDataset: string;
                datasetEntries: string;
                addEntry: string;
                platform: string;
                blogs: string;
                blog: string;
                editBlog: string;
                newBlog: string;
                notFound: string;
            };
        };
        requireAuth: {
            eyebrow: string;
            heading: string;
            description: string;
            highlights: {
                identity: string;
                content: string;
                preferences: string;
            };
            actionNote: string;
            signIn: string;
        };
        home: {
            greeting: string;
            greetingNoName: string;
            workspaces: {
                title: string;
                search: string;
                loading: string;
                empty: string;
                noResults: string;
                orderLabel: string;
                order: {
                    newest: string;
                    oldest: string;
                    az: string;
                    za: string;
                };
                createdOn: string;
            };
        };
        spaces: {
            title: string;
            loading: string;
            list: {
                searchLabel: string;
                empty: string;
                noResults: string;
            };
            create: {
                button: string;
                title: string;
                submit: string;
                success: string;
            };
            edit: {
                button: string;
                title: string;
                success: string;
            };
            delete: {
                button: string;
                heading: string;
                body: string;
                confirm: string;
                success: string;
            };
            fields: {
                namePlaceholder: string;
                description: string;
                descriptionPlaceholder: string;
            };
            detail: {
                loading: string;
                createdOn: string;
                noDescription: string;
                back: string;
            };
            modules: {
                title: string;
                loading: string;
                empty: string;
                collections: string;
                datasets: string;
                blogs: string;
            };
        };
        pane: {
            close: string;
            notFound: string;
        };
        list: {
            orderLabel: string;
            order: {
                newest: string;
                oldest: string;
                az: string;
                za: string;
            };
        };
        collections: {
            title: string;
            loading: string;
            list: {
                searchLabel: string;
                empty: string;
                noResults: string;
            };
            create: {
                button: string;
                title: string;
                submit: string;
                success: string;
            };
            edit: {
                button: string;
                title: string;
                success: string;
            };
            delete: {
                button: string;
                heading: string;
                body: string;
                confirm: string;
                success: string;
            };
            fields: {
                namePlaceholder: string;
                description: string;
                descriptionPlaceholder: string;
            };
            detail: {
                allowed: string;
                loading: string;
                noDescription: string;
            };
        };
        items: {
            title: string;
            loading: string;
            empty: string;
            untitled: string;
            status: {
                pending: string;
                "validation-failed": string;
                completed: string;
                processing: string;
                "processing-failed": string;
                "processing-completed": string;
            };
            upload: {
                button: string;
                title: string;
                choose: string;
                drop: string;
                hint: string;
                submit: string;
                success: string;
                partial_one: string;
                partial_other: string;
                remove: string;
                none: string;
                reason: {
                    size: string;
                    count: string;
                    type: string;
                };
                state: {
                    done: string;
                    failed: string;
                };
                preview: string;
                removeFile: string;
            };
            edit: {
                button: string;
                title: string;
                submit: string;
                success: string;
                label: string;
                placeholder: string;
            };
            delete: {
                button: string;
                heading: string;
                body: string;
                confirm: string;
                success: string;
            };
            view: {
                title: string;
                loading: string;
                open: string;
                noPreview: string;
                details: {
                    type: string;
                    size: string;
                    status: string;
                    uploaded: string;
                };
                notReady: {
                    pending: string;
                    "validation-failed": string;
                    processing: string;
                    "processing-failed": string;
                };
                player: {
                    settings: string;
                    speed: string;
                    quality: string;
                    auto: string;
                    autoQuality: string;
                };
                openOriginal: string;
            };
            selection: {
                label: string;
                clear: string;
                count_one: string;
                count_other: string;
                heading: string;
                body_one: string;
                body_other: string;
                success: string;
            };
        };
        datasets: {
            title: string;
            loading: string;
            list: {
                searchLabel: string;
                empty: string;
                noResults: string;
            };
            delete: {
                button: string;
                heading: string;
                body: string;
                confirm: string;
                success: string;
            };
            types: {
                text: string;
                multiline_text: string;
                number: string;
                date: string;
                datetime: string;
                time: string;
                checkbox: string;
                single_choice: string;
                multiple_choice: string;
                country: string;
                file: string;
            };
            textRules: {
                any: string;
                email: string;
                url: string;
                phone: string;
                digits: string;
                letters_digits: string;
                pattern: string;
            };
            displays: {
                radio: string;
                checkbox: string;
                select: string;
                combobox: string;
            };
            settings: {
                label: string;
                help: string;
                required: string;
                textRule: string;
                pattern: string;
                patternHint: string;
                minLength: string;
                maxLength: string;
                min: string;
                max: string;
                minSelected: string;
                maxSelected: string;
                maxFiles: string;
                maxFilesHint: string;
                maxSize: string;
                maxSizeHint: string;
                display: string;
                displayHint: string;
                id: string;
                idHint: string;
                labelPlaceholder: string;
                helpPlaceholder: string;
                numberPlaceholder: string;
            };
            options: {
                title: string;
                option: string;
                add: string;
                remove: string;
                pasteHint: string;
                lockedHint: string;
            };
            when: {
                label: string;
                ticked: string;
                choose: string;
                search: string;
                selected: string;
            };
            row: {
                required: string;
                when: string;
                whenTicked: string;
                problem: string;
                edit: string;
                addUnder: string;
                remove: string;
            };
            moveUp: string;
            moveDown: string;
            addField: string;
            done: string;
            undo: string;
            removed: string;
            untitled: string;
            fields: string;
            fieldCount: string;
            noFields: string;
            noFieldsHint: string;
            details: {
                namePlaceholder: string;
                description: string;
                descriptionPlaceholder: string;
                update: string;
                updateHint: string;
            };
            create: {
                title: string;
                submit: string;
                confirm: string;
                success: string;
                problems: string;
                heading: string;
                fixed: string;
                fixedFields: string;
                fixedRules: string;
                fixedOptions: string;
                editable: string;
            };
            leave: {
                heading: string;
                body: string;
                confirm: string;
            };
            problems: {
                required: string;
                tooLong: string;
                tooShort: string;
                nameFormat: string;
                idFormat: string;
                idTaken: string;
                outOfRange: string;
                belowMinimum: string;
                pattern: string;
                patternUnsupported: string;
                noOptions: string;
                tooManyOptions: string;
                optionRepeated: string;
                noAnswers: string;
                tooManyAnswers: string;
                noFields: string;
                tooManyFields: string;
                tooManyFiles: string;
                optionTaken: string;
                webAddress: string;
            };
            edit: {
                title: string;
                button: string;
                success: string;
                locked: string;
            };
            duplicate: {
                button: string;
                name: string;
            };
            loadingOne: string;
            preview: {
                title: string;
                check: string;
                hint: string;
                accepted: string;
            };
            answer: {
                search: string;
                choose: string;
                removeFile: string;
                fileLimits_one: string;
                fileLimits_other: string;
                requiredHint: string;
                yes: string;
                no: string;
                files_one: string;
                files_other: string;
                textPlaceholder: string;
                numberPlaceholder: string;
            };
            answerProblems: {
                required: string;
                mustBeTicked: string;
                tooShort: string;
                tooLong: string;
                email: string;
                url: string;
                phone: string;
                digits: string;
                letters_digits: string;
                pattern: string;
                tooSmall: string;
                tooLarge: string;
                tooFewChosen: string;
                tooManyChosen: string;
                tooManyFiles: string;
                fileType: string;
                fileSize: string;
                refused: string;
            };
            filters: {
                title: string;
                any: string;
                from: string;
                to: string;
                apply: string;
                clear: string;
            };
            entries: {
                title: string;
                one: string;
                empty: string;
                noResults: string;
                loading: string;
                loadingOne: string;
                submitted: string;
                noAnswer: string;
                fileMissing: string;
                delete: {
                    button: string;
                    heading: string;
                    body: string;
                    success: string;
                };
                date: string;
                actions: string;
                edit: string;
                editTitle: string;
                edited: string;
                cancel: string;
                save: string;
                uploadedFile: string;
            };
            addEntry: {
                title: string;
                submit: string;
                uploading: string;
                failed: string;
                retry: string;
                sent: string;
                sentHint: string;
                again: string;
                seeEntries: string;
                leave: {
                    heading: string;
                    body: string;
                };
                leaveFiles: {
                    heading: string;
                    body: string;
                };
            };
            links: {
                title: string;
                hint: string;
                link: string;
                label: string;
                url: string;
                remove: string;
                add: string;
                labelPlaceholder: string;
            };
            allowedTypes: {
                label: string;
                image: string;
                imageHint: string;
                video: string;
                videoHint: string;
                audio: string;
                audioHint: string;
                any: string;
                anyHint: string;
                advanced: string;
                custom: string;
                customHint: string;
                invalid: string;
                add: string;
                required: string;
                fixed: string;
                customPlaceholder: string;
            };
            tabs: {
                label: string;
                details: string;
                rules: string;
            };
            steps: {
                label: string;
                details: string;
                fields: string;
                next: string;
                back: string;
            };
        };
        platform: {
            workspaces: {
                title: string;
            };
        };
        blogs: {
            view: {
                fileNotReady: string;
                openFile: string;
                loading: string;
                none: string;
                created: string;
                updated: string;
            };
            title: string;
            delete: {
                success: string;
                button: string;
                heading: string;
                body: string;
                confirm: string;
            };
            tags: {
                button: string;
                field: string;
                placeholder: string;
                add: string;
                loading: string;
                empty: string;
                remove: string;
                removed: string;
            };
            list: {
                noResults: string;
                empty: string;
            };
            loading: string;
            schedule: {
                title: string;
                button: string;
                success: string;
                when: string;
                reschedule: string;
            };
            publish: {
                success: string;
                now: string;
            };
            unpublish: {
                button: string;
                heading: string;
                body: string;
                success: string;
            };
            fields: {
                summary: string;
                tags: string;
                slug: string;
                title: string;
                author: string;
            };
            filters: {
                searchAuthor: string;
                searchTitle: string;
                by: string;
                tags: string;
                match: string;
                anyTag: string;
                allTags: string;
                status: string;
                allBlogs: string;
                published: string;
                scheduled: string;
                title: string;
                apply: string;
                clear: string;
                buttonCount: string;
                chosenTags: string;
            };
            status: {
                scheduledFor: string;
                publishedOn: string;
                unpublished: string;
            };
            editor: {
                newTitle: string;
                titleWildcard: string;
                titleMissing: string;
                tooManyTags: string;
                contentMissing: string;
                saved: string;
                unsaved: string;
                view: string;
                details: string;
                save: string;
                recover: string;
                recoverStale: string;
                restore: string;
                discard: string;
                titlePlaceholder: string;
                summaryPlaceholder: string;
                authorPlaceholder: string;
                publication: string;
                saveOptions: string;
                publishEffect: string;
                timeMissing: string;
                saveOnly: string;
                saveFirst: string;
                removeFile: string;
                cover: string;
                chooseCover: string;
                replaceCover: string;
                fileAdded: string;
                fileUploading: string;
                fileFailed: string;
                fileTooLarge: string;
                notAnImage: string;
                coverMissing: string;
                coverFailed: string;
                content: string;
                placeholder: string;
                contentTooDeep: string;
                cancel: string;
                apply: string;
                blocks: {
                    text: string;
                    heading: string;
                    bullets: string;
                    numbers: string;
                    quote: string;
                    divider: string;
                    headings: string;
                    lists: string;
                    back: string;
                    media: string;
                    image: string;
                    video: string;
                    audio: string;
                    file: string;
                    code: string;
                    table: string;
                    embed: string;
                };
                block: {
                    add: string;
                    menu: string;
                    turnInto: string;
                    source: string;
                    sourcePlaceholder: string;
                    dividerStyle: string;
                    line: string;
                    dots: string;
                    moveUp: string;
                    moveDown: string;
                    addBelow: string;
                    duplicate: string;
                    delete: string;
                    drag: string;
                };
                align: {
                    label: string;
                    start: string;
                    center: string;
                    end: string;
                    justify: string;
                };
                format: {
                    label: string;
                    bold: string;
                    italic: string;
                    underline: string;
                    strikethrough: string;
                    overline: string;
                    link: string;
                    editLink: string;
                    unlink: string;
                    address: string;
                    addressInvalid: string;
                };
                notAVideo: string;
                notAudio: string;
                fileMissing: string;
                filesMissing: string;
                filesFailed: string;
                media: {
                    alt: string;
                    altPlaceholder: string;
                    title: string;
                    titlePlaceholder: string;
                    titleMissing: string;
                    caption: string;
                    captionPlaceholder: string;
                    width: string;
                    widthAuto: string;
                    widthOf: string;
                    replace: string;
                };
                group: {
                    label: string;
                    withAbove: string;
                    add: string;
                    layout: string;
                    grid: string;
                    stack: string;
                    columns: string;
                    vertical: string;
                    top: string;
                    bottom: string;
                    moveUp: string;
                    moveDown: string;
                    ungroup: string;
                    delete: string;
                };
                code: {
                    language: string;
                    none: string;
                };
                embed: {
                    address: string;
                    addressInvalid: string;
                    placeholder: string;
                    shortMapLink: string;
                };
                table: {
                    row: string;
                    rowAbove: string;
                    rowBelow: string;
                    deleteRow: string;
                    column: string;
                    columnBefore: string;
                    columnAfter: string;
                    deleteColumn: string;
                    addHeader: string;
                    removeHeader: string;
                    align: string;
                };
            };
            edit: {
                button: string;
            };
            create: {
                button: string;
            };
        };
    };
}

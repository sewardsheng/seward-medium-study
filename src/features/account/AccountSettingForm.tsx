import { useForm, useStore as useFormStore } from '@tanstack/react-form';
import { Link } from '@tanstack/react-router';

import type { User } from '@/types/User';

import { useChangeAvatar } from '@/hooks/useChangeAvatar';
import { useUploadAvatar } from '@/hooks/useUploadAvatar';
import { useUserUpdate } from '@/hooks/useUserUpdate';
import { profileUpdateSchema } from '@/schemas/AccountSetting.schema';
import Avatar from '@/ui/Avatar';
import { FieldInfo } from '@/ui/FieldInfo';

function AccountSettingForm({ user }: { user: User }) {
    const { avatarURL, currentAvatarFile, handleImageChange } =
        useChangeAvatar(user);

    const { handleUpdate, isUpdating, isUploading } = useUserUpdate(
        user,
        currentAvatarFile,
    );

    useUploadAvatar(currentAvatarFile);

    const form = useForm({
        defaultValues: {
            name: user?.name || '',
        },
        onSubmit: ({ value: { name } }) => {
            handleUpdate({ name });
        },
        validators: {
            onBlur: profileUpdateSchema,
        },
    });
    const name = useFormStore(form.store, (state) => state.values.name);

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                form.handleSubmit();
            }}
        >
            <fieldset className="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
                <label htmlFor="avatar" className="mx-auto cursor-pointer">
                    <Avatar avatarURL={avatarURL} username={name} />
                </label>

                <input
                    className="hidden"
                    id="avatar"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                />
                <label className="label">
                    Email
                    {!user?.emailVerified && (
                        <Link
                            className="link link-error"
                            to="/auth/verify-email"
                        >
                            去验证
                        </Link>
                    )}
                </label>
                <input
                    type="text"
                    disabled
                    className="input"
                    placeholder="My awesome page"
                    value={user?.email}
                />

                <label className="label">Username</label>

                <form.Field
                    name="name"
                    children={(field) => (
                        <>
                            <input
                                id={field.name}
                                name={field.name}
                                className="input"
                                placeholder="Your username"
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(e) =>
                                    field.handleChange(e.target.value)
                                }
                                disabled={isUpdating}
                            />
                            <FieldInfo field={field} />
                        </>
                    )}
                />

                <Link
                    className="link text-right link-secondary"
                    to="/account/security"
                >
                    reset password
                </Link>

                <button className="btn btn-primary" disabled={isUpdating}>
                    {isUpdating && isUploading && (
                        <span className="loading loading-spinner"></span>
                    )}
                    {!isUpdating && !isUploading && 'Update'}
                </button>
            </fieldset>
        </form>
    );
}

export default AccountSettingForm;

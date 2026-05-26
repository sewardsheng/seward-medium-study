const avatarSize = {
    sm: 'sm:w-12',
    md: 'sm:w-16',
    lg: 'sm:w-24',
} as const;

type AvatarSize = keyof typeof avatarSize;

function Avatar({
    avatarURL = '',
    username,
    size = 'sm',
    className = 'w-15',
}: {
    avatarURL?: string;
    username: string;
    size?: AvatarSize;
    className?: string;
}) {
    return (
        <div className={`avatar ${avatarURL ? '' : 'avatar-placeholder'}`}>
            <div
                className={`${avatarSize[size]} rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100 ${className}`}
            >
                {avatarURL && <img src={avatarURL} />}
                {!avatarURL && (
                    <span className="text-xl uppercase">
                        {username.slice(0, 2)}
                    </span>
                )}
            </div>
        </div>
    );
}

export default Avatar;

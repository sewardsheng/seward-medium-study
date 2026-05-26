import AccountSettingForm from '@/features/account/AccountSettingForm';
import { useUserProfile } from '@/hooks/useUserProfile';

function AccountSetting() {
    const { user, isLoading } = useUserProfile();

    return (
        <main className="content-layout-h flex items-center justify-center">
            {!user || isLoading ? (
                <div className="h-32 w-xs skeleton"></div>
            ) : (
                <AccountSettingForm user={user} />
            )}
        </main>
    );
}

export default AccountSetting;

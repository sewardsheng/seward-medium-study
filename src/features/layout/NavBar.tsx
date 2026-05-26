import {
    SignedIn,
    SignedOut,
    UserButton,
} from '@neondatabase/neon-js/auth/react';
import { NotePencilIcon } from '@phosphor-icons/react';
import { useLocation, useNavigate } from '@tanstack/react-router';
import { useAtomValue, useSetAtom } from 'jotai';

import {
    editorEmptySignalAtom,
    editorPublishSignalAtom,
    editUpdateSignalAtom,
    isEditorEmptyAtom,
} from '@/atoms/editor';
import { Route as ArticleEditRoute } from '@/routes/_app/_protected/articles.edit.$articleId';
import { Route as editorRoute } from '@/routes/_app/_protected/editor';

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const isEditorEmpty = useAtomValue(isEditorEmptyAtom);

    const setEditorEmptySignal = useSetAtom(editorEmptySignalAtom);
    const setEditorPublishSignal = useSetAtom(editorPublishSignalAtom);
    const setEditUpdateSignal = useSetAtom(editUpdateSignalAtom);

    const isEditorPage = location.pathname === editorRoute.to;
    const isEditPage = location.pathname.includes(
        ArticleEditRoute.to.split('$')[0],
    );

    return (
        <nav className="w-full rounded-md bg-base-200 shadow-sm max-lg:collapse">
            <input
                id="navbar-1-toggle"
                className="peer hidden"
                type="checkbox"
            />
            <label
                htmlFor="navbar-1-toggle"
                className="fixed inset-0 hidden max-lg:peer-checked:block"
            ></label>
            <div className="collapse-title navbar bg-base-300">
                <div className="navbar-start">
                    {/* Sidebar toggle button */}
                    <label
                        htmlFor="my-drawer-4"
                        aria-label="open sidebar"
                        className="btn btn-square btn-ghost"
                    >
                        {/* Sidebar toggle icon */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2"
                            fill="none"
                            stroke="currentColor"
                            className="my-1.5 inline-block size-4"
                        >
                            <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
                            <path d="M9 4v16"></path>
                            <path d="M14 10l2 2l-2 2"></path>
                        </svg>
                    </label>

                    {/* Logo back to home */}
                    <button
                        onClick={() => navigate({ to: '/' })}
                        className="btn text-xl btn-ghost"
                    >
                        Aedium
                    </button>
                    {isEditorPage && (
                        <input
                            type="text"
                            placeholder="Search"
                            className="input-bordered input mr-1 w-38 lg:w-auto"
                        />
                    )}
                </div>

                {/* Login button */}
                <div className="navbar-end">
                    <SignedIn>
                        {/* 在editor中应为发布按钮 */}
                        {isEditorPage ? (
                            <>
                                <button
                                    className="btn mr-1 btn-ghost btn-sm btn-accent sm:btn-md"
                                    disabled={isEditorEmpty}
                                    onClick={() =>
                                        setEditorPublishSignal((pre) => pre + 1)
                                    }
                                >
                                    <NotePencilIcon size={24} weight="thin" />
                                    Publish
                                </button>
                                <button
                                    className="btn mr-1 btn-ghost btn-sm btn-error sm:btn-md"
                                    disabled={isEditorEmpty}
                                    onClick={() =>
                                        setEditorEmptySignal((pre) => pre + 1)
                                    }
                                >
                                    <NotePencilIcon size={24} weight="thin" />
                                    Discard draft
                                </button>
                            </>
                        ) : (
                            !isEditorPage &&
                            !isEditPage && (
                                <button
                                    className="btn mr-1 hidden btn-ghost btn-sm sm:inline-flex sm:btn-md"
                                    onClick={() => navigate({ to: '/editor' })}
                                >
                                    <NotePencilIcon size={24} weight="thin" />
                                    Write
                                </button>
                            )
                        )}

                        {/** 在编辑页面应显示更新按钮 */}
                        {isEditPage && (
                            <button
                                className="btn mr-1 hidden btn-sm btn-accent sm:inline-flex sm:btn-md"
                                onClick={() =>
                                    setEditUpdateSignal((pre) => pre + 1)
                                }
                            >
                                Update
                            </button>
                        )}
                    </SignedIn>

                    <SignedOut>
                        <button
                            onClick={() =>
                                navigate({
                                    to: '/auth/$pathname',
                                    params: {
                                        pathname: 'sign-in',
                                    },
                                })
                            }
                            className="btn btn-sm btn-primary sm:btn-md"
                        >
                            Login
                        </button>
                    </SignedOut>

                    <SignedIn>
                        <UserButton size="icon" />
                    </SignedIn>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;

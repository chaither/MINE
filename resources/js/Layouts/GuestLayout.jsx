import ApplicationLogo from '@/Components/ApplicationLogo';
import ThemeToggle from '@/Components/ThemeToggle';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-slate-50 dark:bg-slate-950 pt-6 sm:justify-center sm:pt-0 transition-colors duration-300">
            <div className="absolute top-4 right-4">
                <ThemeToggle />
            </div>
            
            <div className="animate-in fade-in zoom-in duration-500">
                <Link href="/">
                    <ApplicationLogo className="h-20 w-20 fill-current text-indigo-600 dark:text-indigo-400" />
                </Link>
            </div>

            <div className="mt-6 w-full overflow-hidden bg-white dark:bg-slate-900 px-6 py-8 shadow-xl dark:shadow-slate-900/20 sm:max-w-md sm:rounded-2xl border border-transparent dark:border-slate-800 animate-in slide-in-from-bottom-4 duration-700">
                {children}
            </div>
        </div>
    );
}


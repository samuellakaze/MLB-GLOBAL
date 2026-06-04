import useAuth from "@/utils/useAuth";
import { LogOut } from "lucide-react";

function LogOutPage() {
  const { signOut } = useAuth();
  const handleSignOut = async () => {
    await signOut({
      callbackUrl: "/",
      redirect: true,
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-white font-inter">
      <div className="w-full max-w-sm px-6 text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white">
            <LogOut className="h-6 w-6 text-gray-400" />
          </div>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          Sign out
        </h1>
        <p className="mt-2 mb-8 text-sm text-gray-500">
          Are you sure you want to log out? Your journal is safely encrypted.
        </p>

        <button
          onClick={handleSignOut}
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-700"
        >
          Confirm Sign out
        </button>

        <a
          href="/"
          className="mt-4 inline-block text-sm font-medium text-gray-500 hover:text-gray-900"
        >
          Cancel and go home
        </a>
      </div>
    </div>
  );
}

export default LogOutPage;

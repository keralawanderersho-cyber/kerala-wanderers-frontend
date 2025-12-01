

import BackButtonNav from "@/components/ui/BackButtonNav";
import RequestList from "./RequestList";
import SearchInput from "./ui/SearchInput";
import SearchList from "./SearchList";

export default function UserRequest({ search }: { search: string }) {
  console.log("dadadadada", search)
  return (
    <div className="min-h-screen bg-background text-white font-sans max-w-full sm:max-w-full lg:max-w-sm mx-auto">
      {/* ---- Header ---- */}
      <BackButtonNav />

      <div className="px-5">
        {/* ---- Search Bar ---- */}
        <div className="mt-6">
          <SearchInput initialSearch={search as string} />
        </div>

        {/* ---- Club Requests List ---- */}
        {search ? <SearchList search={search} /> : <RequestList />}
      </div>
    </div>
  );
}

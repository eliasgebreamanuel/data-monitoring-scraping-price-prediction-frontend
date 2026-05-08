import { getProjects, getUserByClerkId } from "../lib/projectApi"; 
import Link from "next/link";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function ProjectsPage() {
  const clerkUser = await currentUser();
  
  if (!clerkUser) {
    redirect("/sign-in");
  }

  const dbUser = await getUserByClerkId(clerkUser.id);
  const internalUuid = dbUser?.user_uuid;

  const res = await getProjects();

  const myProjects = res.data.filter((p: any) => p.owner_uuid === internalUuid);

  const formatCurrency = (amount: number, symbol: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: symbol.length === 3 ? symbol : "USD",
    }).format(amount);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Projects</h1>
          <p className="text-slate-500">
            Showing projects created by <span className="font-semibold text-slate-700">{clerkUser.firstName}</span>
          </p>
        </div>
        <Link 
          href="/projects/create" 
          className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition"
        >
          + New Project
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myProjects.map((p: any) => (
          <div 
            key={p.project_uuid} 
            className="group relative bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10 uppercase tracking-wide">
                {p.project_status || "Active"}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {new Date(p.created_at).toLocaleDateString()}
              </span>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition">
                {p.project_name}
              </h3>
              <p className="text-sm text-slate-500 mt-1 flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {p.address}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-t border-slate-100">
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Hard Costs</p>
                <p className="text-sm font-semibold text-slate-700">{formatCurrency(p.hard_costs, p.currency)}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Soft Costs</p>
                <p className="text-sm font-semibold text-slate-700">{formatCurrency(p.soft_costs, p.currency)}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between pt-4 border-t border-slate-100">
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">
                {p.project_type}
              </span>
              <Link 
                href={`/projects/${p.project_uuid}`}
                className="text-sm font-semibold text-blue-600 hover:text-blue-800"
              >
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {myProjects.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-3xl">
          <p className="text-slate-500 font-medium">You haven't created any projects yet.</p>
          <Link href="/projects/create" className="text-blue-600 text-sm hover:underline mt-2 inline-block">
            Create your first project now
          </Link>
        </div>
      )}
    </div>
  );
}
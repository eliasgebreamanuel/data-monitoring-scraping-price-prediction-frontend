import { getProject } from "@/lib/projectApi";
import Link from "next/link";

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await getProject(id);
  const project = res?.data;

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-2xl font-bold text-slate-800">Project not found</h1>
        <Link href="/projects" className="mt-4 text-blue-600 hover:underline">
          ← Back to all projects
        </Link>
      </div>
    );
  }

//   const formatCurrency = (num: number) => 
//     new Intl.NumberFormat('en-US', { style: 'currency', currency: project.currency || 'USD' }).format(num);
const formatCurrency = (num: number) => {
    try {
      // Check if project.currency is a valid 3-letter string (like USD)
      const currencyCode = (project.currency && project.currency.length === 3) 
        ? project.currency.toUpperCase() 
        : 'USD';

      return new Intl.NumberFormat('en-US', { 
        style: 'currency', 
        currency: currencyCode 
      }).format(num);
    } catch (error) {
      // If the currency code is still invalid (like "I"), 
      // just show the number with a $ sign as a fallback.
      return `$${num.toLocaleString()}`;
    }
  };
  const formatDate = (dateStr: string) => 
    new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* --- BREADCRUMBS & NAVIGATION --- */}
      <nav className="flex items-center space-x-2 text-sm text-slate-500">
        <Link href="/projects" className="hover:text-slate-800 transition">Projects</Link>
        <span>/</span>
        <span className="text-slate-800 font-medium">{project.project_name}</span>
      </nav>

      {/* --- HERO SECTION --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              {project.project_name}
            </h1>
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest">
              {project.project_status}
            </span>
          </div>
          <p className="text-lg text-slate-500 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            {project.address}
          </p>
        </div>

<div className="flex gap-3">
  <Link 
    href={`/projects/${id}/edit`} 
    className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition"
  >
    Edit Project
  </Link>
</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- LEFT COLUMN: DETAILS --- */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Overview Card */}
          <section className="bg-white border border-slate-200 rounded-3xl p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Project Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Project Type</label>
                <p className="text-slate-700 font-medium mt-1">{project.project_type}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contract Type</label>
                <p className="text-slate-700 font-medium mt-1">{project.contract_type}</p>
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Scope of Work</label>
                <p className="text-slate-700 mt-2 leading-relaxed">{project.scope_of_work}</p>
              </div>
            </div>
          </section>

          {/* Milestone Card */}
          <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900">Current Milestone</h2>
              <span className="text-sm font-medium text-slate-500">Timeline: {formatDate(project.milestone_start_date)} - {formatDate(project.milestone_end_date)}</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-lg text-slate-800">{project.milestones_title}</h3>
              <p className="text-slate-600 mt-2 text-sm leading-relaxed">{project.milestone_description}</p>
            </div>
          </section>
        </div>

        {/* --- RIGHT COLUMN: STATS & DATES --- */}
        <div className="space-y-8">
          
          {/* Financials Card */}
          <section className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Financial Summary</h2>
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Hard Costs</p>
                <p className="text-2xl font-bold text-slate-900">{formatCurrency(project.hard_costs)}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Soft Costs</p>
                <p className="text-2xl font-bold text-slate-900">{formatCurrency(project.soft_costs)}</p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase">Total Estimated</p>
                <p className="text-3xl font-black text-blue-600">{formatCurrency(project.hard_costs + project.soft_costs)}</p>
              </div>
            </div>
          </section>

          {/* Timeline Card */}
          <section className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Key Dates</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Start Date</span>
                <span className="text-sm font-semibold text-slate-700">{formatDate(project.start_date)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Completion</span>
                <span className="text-sm font-semibold text-slate-700">{formatDate(project.completion_date)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Final Occupancy</span>
                <span className="text-sm font-semibold text-slate-700">{formatDate(project.final_occupancy_date)}</span>
              </div>
            </div>
          </section>

          {/* Permits Card */}
          <section className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Permits</h2>
            <div className="flex flex-wrap gap-2">
              {project.permit_numbers.map((permit: string) => (
                <span key={permit} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-sm font-mono border border-slate-200">
                  {permit}
                </span>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
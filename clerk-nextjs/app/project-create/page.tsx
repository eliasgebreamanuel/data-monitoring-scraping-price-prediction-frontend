import CreateHeader from '../components/project-create/CreateHeader';
import UploadSections from '../components/project-create/UploadSections';
import IdentityForm from '../components/project-edit/IdentityForm'; // Reuse existing layout
import FinancialLegal from '../components/project-create/FinancialLegal';
import SchedulingForm from '../components/project-edit/SchedulingForm'; // Reuse existing layout
import Sidebar from '../components/SideBar';

export default function ProjectCreatePage() {
  return (
    <div className="flex min-h-screen bg-[#FAFDFF]">
      <Sidebar />
      <main className="ml-[223px] flex-1 p-10 pb-20">
        <div className="mx-auto max-w-[1153px]">
          <CreateHeader />
          
          <div className="bg-white rounded-2xl border border-[#DFE4EA] p-8 shadow-sm space-y-12">
            <div className="flex gap-[60px] items-start">
               {/* Left Column */}
               <div className="flex-1 space-y-10">
                  <UploadSections />
                  <IdentityForm /> 
               </div>
               
               {/* Right Column */}
               <FinancialLegal />
            </div>
            
            <SchedulingForm />

            {/* Bottom Actions */}
            <div className="flex justify-center gap-4 pt-8">
              <button className="w-[222px] h-[45px] rounded-lg bg-[#1E293B] text-white font-medium hover:bg-slate-800">
                Save
              </button>
              <button className="w-[216px] h-[45px] rounded-lg border border-[#1E293B] bg-white text-[#1E293B] font-medium hover:bg-gray-50">
                Cancel
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
import StatusTracker from '../components/project-detail/StatusTracker'; // Reuse existing
import EditHeader from '../components/project-edit/EditHeader';
import IdentityForm from '../components/project-edit/IdentityForm';
import FilesAndIDs from '../components/project-edit/FilesAndIDs';
import SchedulingForm from '../components/project-edit/SchedulingForm';
import Sidebar from '../components/SideBar';

export default function ProjectEditPage() {
  return (
    <div className="flex min-h-screen bg-[#FAFDFF]">
      <Sidebar />
      <main className="ml-[223px] flex-1 p-10">
        <div className="mx-auto max-w-[1153px]">
          <EditHeader />
          <StatusTracker />
          
          {/* Main Form White Container */}
          <div className="bg-white rounded-2xl border border-[#DFE4EA] p-8 shadow-sm">
             <div className="flex gap-[60px] items-start">
                <IdentityForm />
                <FilesAndIDs />
             </div>
             <SchedulingForm />
          </div>
        </div>
      </main>
    </div>
  );
}
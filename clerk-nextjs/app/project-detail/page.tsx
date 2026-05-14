import DetailHeader from '../components/project-detail/DetailHeader';
import StatusTracker from '../components/project-detail/StatusTracker';
import { QAValidation, MetadataCard } from '../components/project-detail/QAValidation';
import ReportsGrid from '../components/project-detail/ReportsGrid';
import Sidebar from '../components/SideBar';

export default function ProjectDetailPage() {
  return (
    <div className="flex min-h-screen bg-[#FAFDFF]">
      <Sidebar />
      <main className="ml-[223px] flex-1 p-10">
        <div className="mx-auto max-w-[1153px]">
          <DetailHeader />
          <StatusTracker />
          <div className="flex gap-8">
            <QAValidation />
            <MetadataCard />
          </div>
          <ReportsGrid />
        </div>
      </main>
    </div>
  );
}
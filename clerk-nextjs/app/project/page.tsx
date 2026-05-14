import ProjectHeader from "../components/project/ProjectHeader";
import ProjectTable from "../components/project/ProjectTable";
import Sidebar from "../components/SideBar";

export default function ProjectPage() {
  return (
    <div className="flex min-h-screen bg-[#FAFDFF]">
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Content Area: Offset by sidebar width (223px) */}
      <main className="ml-[223px] flex-1 p-10">
        <div className="mx-auto max-w-[1200px]">
          <ProjectHeader />
          <ProjectTable />
        </div>
      </main>
    </div>
  );
}
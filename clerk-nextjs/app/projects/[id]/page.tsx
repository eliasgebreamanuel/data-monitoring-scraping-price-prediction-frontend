import { auth } from "@clerk/nextjs/server";
import { getProject } from "@/app/lib/projectApi";
import { redirect } from "next/navigation";
import Sidebar from "../../components/SideBar";
import DetailHeader from "../../components/project-detail/DetailHeader";
import StatusTracker from "../../components/project-detail/StatusTracker";
import { QAValidation, MetadataCard } from "../../components/project-detail/QAValidation";
import ReportsGrid from "../../components/project-detail/ReportsGrid";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  
  const { getToken } = await auth();
  const token = await getToken();

  if (!token) {
    redirect("/sign-in");
  }

  const res = await getProject(id, token);
  const project = res?.data;

  if (!project) {
    return <div className="p-20 text-center">Project not found</div>;
  }

  return (
    <div className="flex min-h-screen bg-[#FAFDFF]">
      <Sidebar />
      <main className="ml-[223px] flex-1 p-10">
        <div className="mx-auto max-w-[1153px]">
          <DetailHeader id={id} />
          
          <StatusTracker project={project} />
          
          <div className="flex gap-8">
            <QAValidation project={project} />
            <MetadataCard project={project} />
          </div>
          
          <ReportsGrid project={project} />
        </div>
      </main>
    </div>
  );
}

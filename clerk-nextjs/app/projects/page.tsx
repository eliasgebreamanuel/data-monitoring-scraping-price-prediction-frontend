import { auth, currentUser } from "@clerk/nextjs/server"; // Added auth
import { redirect } from "next/navigation";
import { getProjects, getUserByClerkId } from "../lib/projectApi";
import Sidebar from "../components/SideBar";
import ProjectHeader from "../components/project/ProjectHeader";
import ProjectTable from "../components/project/ProjectTable";

export default async function ProjectPage() {
  const clerkUser = await currentUser();
  const { getToken } = await auth();
  const token = await getToken();

  if (!clerkUser || !token) {
    redirect("/sign-in");
  }

  const dbUser = await getUserByClerkId(clerkUser.id, token);
  const res = await getProjects(token);

  const myProjects = res?.data || [];

  return (
    <div className="flex min-h-screen bg-[#FAFDFF]">
      <Sidebar />
      <main className="ml-[223px] flex-1 p-10">
        <div className="mx-auto max-w-[1200px]">
          <ProjectHeader />
          <ProjectTable projects={myProjects} />
        </div>
      </main>
    </div>
  );
}
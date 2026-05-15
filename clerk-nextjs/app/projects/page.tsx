import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getProjects, getUserByClerkId } from "../lib/projectApi";
import Sidebar from "../components/SideBar";
import ProjectHeader from "../components/project/ProjectHeader";
import ProjectTable from "../components/project/ProjectTable";

export default async function ProjectPage() {
  const clerkUser = await currentUser();
  
  if (!clerkUser) {
    redirect("/sign-in");
  }

  const dbUser = await getUserByClerkId(clerkUser.id);
  const internalUuid = dbUser?.user_uuid;
  const res = await getProjects();
  console.log("zzzz is ", res)
  const myProjects = res.data.filter((p: any) => p.owner_uuid === internalUuid);
console.log("My projects are ", myProjects)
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
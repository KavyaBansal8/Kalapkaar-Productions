// app/auth/welcome/page.js

import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/auth/LogoutButton";
import DeleteAccountButton from "@/components/auth/DeleteAccountButton";
import Image from "next/image";
import ProjectInquiryFormWrapper from "@/components/project/ProjectInquiryFormWrapper";

export default async function Dashboard() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/signin");

  return (
    <div className="min-h-screen bg-[#1A130A] text-[#D6BC8A] px-6 py-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.jpg"
            alt="Logo"
            width={50}
            height={50}
            className="rounded-full border border-[#D6BC8A]"
          />
          <div className="uppercase tracking-wide font-semibold">
            <div className="text-xl">KALAPKAAR</div>
            <div className="text-s">Productions</div>
          </div>
        </div>
        <LogoutButton />
      </header>

      {/* Welcome */}
      <h1 className="text-4xl font-semibold mb-8">Welcome back, {user.name}</h1>

      {/* Layout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Profile Section */}
        <div className="col-span-1 bg-[#2A1F14] p-6 rounded-xl border border-[#3A2A15] flex flex-col items-center">
          <div className="flex items-center justify-center w-[100px] h-[100px] mb-4 border-2 border-[#D6BC8A] rounded-full overflow-hidden">
            <Image
              src="/logo.jpg"
              alt={user.name}
              width={100}
              height={100}
              className="object-cover"
            />
          </div>

          <h2 className="text-xl font-semibold mb-1">{user.name}</h2>
          <p className="text-sm text-[#E6C78C] mb-4">
            Signed up with {user.authType}
          </p>
          <button className="border border-[#D6BC8A] px-4 py-2 rounded-md text-sm hover:bg-[#3A2A15] mb-4">
            Edit Profile
          </button>
          <DeleteAccountButton userId={user.id} />

          {/* Quick Links */}
          <div className="w-full mt-6 text-left">
            <h3 className="text-lg font-medium mb-2">Quick Tools</h3>
            <a
              href="https://kavyabansal-noiseremoval.hf.space/"
              target="_blank"
              aria-label="Noise Remover"
            >
            <button className="w-full border border-[#3A2A15] px-4 py-2 rounded-md text-left text-sm hover:bg-[#3A2A15]">
              Noise Removal
            </button>
            </a>
          </div>
        </div>

        {/* Action Grid */}
        <div className="col-span-2 grid grid-cols-2 gap-4">
          <CardButton label="My Projects" icon="📁" />
          <CardButton label="Start New Project" icon="➕" action="newProject" />
          <CardButton label="Messages" icon="💬" />
          <CardButton label="Invoices" icon="📄" />
        </div>

        {/* Right Side Widgets */}
        <div className="col-span-1 flex flex-col gap-4">
          <div className="bg-[#2A1F14] p-4 rounded-xl border border-[#3A2A15]">
            <h3 className="text-lg font-semibold mb-2">Notifications</h3>
            <p className="text-sm text-[#CBB583]">
              You have no new notifications.
            </p>
          </div>
          <div className="bg-[#2A1F14] p-4 rounded-xl border border-[#3A2A15]">
            <h3 className="text-lg font-semibold mb-2">Upcoming Tasks</h3>
            <p className="text-sm text-[#CBB583]">Nothing scheduled yet.</p>
          </div>
        </div>
      </div>
      
      {/* Project Inquiry Form */}
      <ProjectInquiryFormWrapper userId={user.id} />
    </div>
  );
}

function CardButton({ label, icon, action }) {
  return (
    <button 
      className="flex items-center gap-2 p-4 border border-[#3A2A15] rounded-xl hover:bg-[#3A2A15] transition-colors"
      data-action={action}
    >
      <span className="text-2xl">{icon}</span>
      <span className="text-lg font-medium">{label}</span>
    </button>
  );
}

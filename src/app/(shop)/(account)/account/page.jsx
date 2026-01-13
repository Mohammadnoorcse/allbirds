"use client";

import DashboardCards from "@/components/account/DashboardCards";
import ProfileCard from "@/components/account/ProfileCard";
import RecentOrders from "@/components/account/RecentOrders";
import Sidebar from "@/components/account/Sidebar";

const page = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-6 px-4">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="lg:col-span-3 flex flex-col gap-6">

          <ProfileCard />
          <DashboardCards />
          <RecentOrders />

        </div>
      </div>
    </div>
  )
}

export default page

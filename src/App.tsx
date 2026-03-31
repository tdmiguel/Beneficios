/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import Dashboard from "@/pages/Dashboard";
import Benefits from "@/pages/Benefits";
import BenefitForm from "@/pages/BenefitForm";
import Groups from "@/pages/Groups";
import Associations from "@/pages/Associations";
import Users from "@/pages/Users";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background flex overflow-hidden">
        <Sidebar />
        <div className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
          <TopBar />
          <main className="flex-1 mt-16 p-8 lg:p-12 overflow-y-auto custom-scrollbar">
            <div className="max-w-7xl mx-auto pb-20">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/benefits" element={<Benefits />} />
                <Route path="/benefits/new" element={<BenefitForm />} />
                <Route path="/groups" element={<Groups />} />
                <Route path="/associations" element={<Associations />} />
                <Route path="/users" element={<Users />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </Router>
  );
}


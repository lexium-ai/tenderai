"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileBox, Building2, Users, FileSignature, DollarSign } from "lucide-react";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("info");

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      <div>
        <h2 className="text-3xl font-display text-[var(--color-navy)]">Company Profile Vault</h2>
        <p className="text-[var(--color-text-muted)] mt-1">Manage your business details, certifications, and past work used to generate bids.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto overflow-y-hidden border-b border-[var(--color-border)] rounded-none bg-transparent p-0 h-auto">
          <TabsTrigger value="info" className="data-[state=active]:border-b-2 data-[state=active]:border-[var(--color-copper)] data-[state=active]:shadow-none rounded-none py-3 px-4 font-medium data-[state=active]:bg-transparent">
            <Building2 className="h-4 w-4 mr-2" /> Company Info
          </TabsTrigger>
          <TabsTrigger value="docs" className="data-[state=active]:border-b-2 data-[state=active]:border-[var(--color-copper)] data-[state=active]:shadow-none rounded-none py-3 px-4 font-medium data-[state=active]:bg-transparent">
            <FileBox className="h-4 w-4 mr-2" /> Documents & Certs
          </TabsTrigger>
          <TabsTrigger value="projects" className="data-[state=active]:border-b-2 data-[state=active]:border-[var(--color-copper)] data-[state=active]:shadow-none rounded-none py-3 px-4 font-medium data-[state=active]:bg-transparent">
            <FileSignature className="h-4 w-4 mr-2" /> Past Projects
          </TabsTrigger>
          <TabsTrigger value="team" className="data-[state=active]:border-b-2 data-[state=active]:border-[var(--color-copper)] data-[state=active]:shadow-none rounded-none py-3 px-4 font-medium data-[state=active]:bg-transparent">
            <Users className="h-4 w-4 mr-2" /> Team Resumes
          </TabsTrigger>
          <TabsTrigger value="rates" className="data-[state=active]:border-b-2 data-[state=active]:border-[var(--color-copper)] data-[state=active]:shadow-none rounded-none py-3 px-4 font-medium data-[state=active]:bg-transparent">
            <DollarSign className="h-4 w-4 mr-2" /> Standard Rates
          </TabsTrigger>
        </TabsList>

        <div className="mt-6">
          <TabsContent value="info">
            <Card>
              <CardHeader>
                <CardTitle>Business Details</CardTitle>
                <CardDescription>Core information injected into executive summaries and cover letters.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--color-navy)]">Legal Company Name</label>
                    <Input defaultValue="Doe Electrical Services Pty Ltd" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--color-navy)]">ABN / Registration Number</label>
                    <Input defaultValue="12 345 678 910" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--color-navy)]">Primary Trade</label>
                    <Input defaultValue="Electrical Contracting" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--color-navy)]">Years in Operation</label>
                    <Input defaultValue="15" type="number" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--color-navy)]">Company Overview</label>
                  <textarea 
                    className="flex min-h-[120px] w-full rounded-md border border-[var(--color-border)] bg-white px-3 py-2 text-sm ring-offset-[var(--color-surface)] placeholder:text-[var(--color-text-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]"
                    defaultValue="Doe Electrical Services is a premier Tier-2 electrical contractor specializing in commercial and government infrastructure projects. With over 15 years of incident-free operations..."
                  />
                </div>

                <div className="flex justify-end">
                  <Button>Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Placeholders for other tabs to show architecture */}
          <TabsContent value="docs">
            <Card>
              <CardContent className="pt-6 flex flex-col items-center justify-center min-h-[300px] text-center border-2 border-dashed border-[var(--color-border)] rounded-lg m-6 bg-[var(--color-surface)]">
                <FileBox className="h-12 w-12 text-[var(--color-text-light)] mb-4" />
                <h3 className="text-lg font-semibold text-[var(--color-navy)]">Upload Certifications</h3>
                <p className="text-sm text-[var(--color-text-muted)] mt-1 max-w-sm mb-6">
                  Upload your ISO certs, insurance docs, and licenses. The AI will read them and use them as evidence in bids.
                </p>
                <Button variant="outline">Browse Files</Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="projects">
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-8 text-center">
              <p className="text-[var(--color-text-muted)]">Past Projects tab content goes here.</p>
            </div>
          </TabsContent>
          
          <TabsContent value="team">
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-8 text-center">
              <p className="text-[var(--color-text-muted)]">Team Resumes tab content goes here.</p>
            </div>
          </TabsContent>
          
          <TabsContent value="rates">
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-8 text-center">
              <p className="text-[var(--color-text-muted)]">Standard Rates tab content goes here.</p>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

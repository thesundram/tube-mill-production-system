"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function SettingsPage() {
  const [savedMessage, setSavedMessage] = useState("")

  const handleSaveSettings = () => {
    setSavedMessage("Settings saved successfully!")
    setTimeout(() => setSavedMessage(""), 3000)
  }

  return (
    <main className="flex-1 overflow-auto">
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-2">Configure system preferences and parameters</p>
        </div>

        {/* System Configuration */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">System Configuration</h2>

          <Card className="p-6 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">System Name</label>
                <input
                  type="text"
                  defaultValue="TubeMill Production System"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Facility Name</label>
                <input
                  type="text"
                  placeholder="Enter your steel service centre name"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <input
                  type="text"
                  placeholder="Enter facility location"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>
            </div>
          </Card>
        </div>

        {/* KPI Thresholds */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">KPI Alert Thresholds</h2>

          <Card className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Minimum Yield % (Alert)</label>
                <input
                  type="number"
                  defaultValue="90"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Maximum Scrap % (Alert)</label>
                <input
                  type="number"
                  defaultValue="10"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Speed Deviation % (Alert)</label>
                <input
                  type="number"
                  defaultValue="15"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Downtime Threshold (Minutes)</label>
                <input
                  type="number"
                  defaultValue="60"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>
            </div>
          </Card>
        </div>

        {/* Operational Settings */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Operational Settings</h2>

          <Card className="p-6 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Standard Shift Duration (Hours)</label>
                <input
                  type="number"
                  defaultValue="8"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Number of Shifts Per Day</label>
                <input
                  type="number"
                  defaultValue="3"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Default Mill Speed (m/min)</label>
                <input
                  type="number"
                  defaultValue="100"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>
            </div>
          </Card>
        </div>

        {/* System Information */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">System Information</h2>

          <Card className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Version</p>
                <p className="font-semibold">1.0.0</p>
              </div>
              <div>
                <p className="text-muted-foreground">Build</p>
                <p className="font-semibold">Phase 1</p>
              </div>
              <div>
                <p className="text-muted-foreground">Database</p>
                <p className="font-semibold">LocalStorage (Development)</p>
              </div>
              <div>
                <p className="text-muted-foreground">Last Updated</p>
                <p className="font-semibold">{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button onClick={handleSaveSettings} className="px-8">
            Save Settings
          </Button>
          <Button variant="outline">Reset to Defaults</Button>
        </div>

        {savedMessage && <div className="text-green-600 font-semibold">{savedMessage}</div>}
      </div>
    </main>
  )
}

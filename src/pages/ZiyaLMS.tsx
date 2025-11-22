import React from "react";
import { Button } from "@/components/ui/button";

const ZiyaLMS: React.FC = () => {
  return (
    <div className="py-24 bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground mb-4">Ziya LMS</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Deliver courses, training programs, and certifications with Ziya's LMS. Create engaging lessons, track
          learner progress, and integrate with your CRM and Forms to automate enrollments and reporting.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Course Builder</h3>
            <p className="text-sm text-muted-foreground mb-4">Design lessons, quizzes, and multimedia-rich content.</p>
            <Button variant="hero">Create Course</Button>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Reports & Progress</h3>
            <p className="text-sm text-muted-foreground mb-4">Track learner completion, scores, and certifications.</p>
            <Button variant="outline">View Reports</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZiyaLMS;

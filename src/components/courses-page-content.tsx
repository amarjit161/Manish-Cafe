"use client";

import { useState } from "react";
import { COURSES } from "@/lib/site-data";
import { CourseEnquiryForm } from "@/components/course-enquiry-form";
import { Reveal } from "@/components/gsap/reveal";
import { TiltCard } from "@/components/gsap/tilt-card";

export function CoursesPageContent() {
  const [selected, setSelected] = useState<string>(COURSES[0].name);
  const [formKey, setFormKey] = useState(0);

  function chooseCourse(name: string) {
    setSelected(name);
    setFormKey((k) => k + 1);
    document.getElementById("course-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <Reveal stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12 md:mb-16">
        {COURSES.map((course) => (
          <TiltCard key={course.id} maxTilt={6}>
            <button
              onClick={() => chooseCourse(course.name)}
              className="w-full h-full text-left bg-panel rounded-[20px] border border-line p-5 md:p-6 flex flex-col gap-2 hover:border-lime/60 hover:shadow-[0_0_40px_-12px_rgba(198,255,61,0.45)] transition-[border-color,box-shadow]"
            >
              <span className="material-symbols-outlined text-lime text-[28px] mb-2">
                {course.icon}
              </span>
              <h3 className="font-display text-xl font-bold tracking-[-0.04em] text-fg">{course.name}</h3>
              <p className="font-mono text-xs uppercase text-fg-2">{course.duration}</p>
              <p className="mt-auto pt-3 font-mono text-2xl text-fg">₹{course.fee.toLocaleString("en-IN")}</p>
            </button>
          </TiltCard>
        ))}
      </Reveal>

      <Reveal>
        <CourseEnquiryForm key={formKey} preselected={selected} />
      </Reveal>
    </>
  );
}

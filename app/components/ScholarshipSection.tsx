"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2, Send } from "lucide-react";

const achievements = [
  "Ranked 41st University in the UK - The Guardian University Guide 2026",
  "Compliance Diamond Rating 2025 - Awarded by the Ras Al Khaimah Department of Knowledge",
  "Ranked 5th university in the UK for student experience in the Daily Mail University Guide 2026",
  "Diamond rating in the RAKEZ - QAA UK Quality Evaluation Ranking 2023",
];

export default function ScholarshipSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A1414] text-white">
  <div
  className="absolute inset-0 bg-cover bg-center opacity-100"
  style={{ backgroundImage: "url('/ca.jpeg')" }}
/>

<div className="absolute inset-0 bg-[#0A1414]/45" />

<div className="absolute inset-0 bg-gradient-to-r from-[#0A1414]/65 via-[#0A1414]/35 to-[#0A1414]/55" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 md:py-28 lg:grid-cols-[48%_52%]">
        {/* LEFT FORM */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="max-w-xl"
        >
          <p className="font-neue text-sm font-bold uppercase tracking-[0.28em] text-[#C8EB00]">
            Scholarship Enquiry
          </p>

          <h2 className="font-garage mt-5 text-[52px] font-black uppercase leading-[0.9] tracking-[-0.04em] md:text-[78px]">
            Interested in
            <br />
            <span className="text-[#C8EB00]">Scholarship?</span>
          </h2>

          <p className="mt-5 text-lg font-medium text-white/85">
            Please complete this form and our admissions team will contact you.
          </p>

          <form className="mt-8 grid gap-5 sm:grid-cols-2">
            {["Name", "Email", "Mobile"].map((field) => (
              <input
                key={field}
                type={field === "Email" ? "email" : "text"}
                placeholder={field}
                className="border-b border-white/45 bg-white/5 px-3 py-4 text-white placeholder:text-white/80 outline-none transition focus:border-[#C8EB00]"
              />
            ))}

            <select className="border-b border-white/45 bg-white/5 px-3 py-4 text-white outline-none transition focus:border-[#C8EB00]">
              <option className="text-black">Select Course</option>
              <option className="text-black">Computer Science</option>
              <option className="text-black">Games Development</option>
              <option className="text-black">Graphic Design</option>
              <option className="text-black">Business & Management</option>
            </select>

            <select className="sm:col-span-2 border-b border-white/45 bg-white/5 px-3 py-4 text-white outline-none transition focus:border-[#C8EB00]">
              <option className="text-black">Select Country</option>
              <option className="text-black">United Arab Emirates</option>
              <option className="text-black">Pakistan</option>
              <option className="text-black">India</option>
              <option className="text-black">Saudi Arabia</option>
            </select>

            <button
              type="button"
              className="font-garage mt-2 inline-flex w-fit items-center gap-3 bg-[#C8EB00] px-8 py-4 text-[18px] font-black uppercase text-[#0A1414] transition hover:bg-white"
            >
              Send
              <Send className="h-5 w-5" />
            </button>
          </form>
        </motion.div>

        {/* RIGHT ACHIEVEMENTS */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          {achievements.map((item, index) => (
            <div
              key={item}
              className="border-b border-white/20 pb-6"
            >
              <div className="flex gap-4">
                <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C8EB00]/50 text-[#C8EB00]">
                  {index === 1 || index === 3 ? (
                    <Award className="h-6 w-6" />
                  ) : (
                    <CheckCircle2 className="h-6 w-6" />
                  )}
                </div>

                <p className="font-neue text-lg font-bold leading-7 text-white md:text-xl">
                  {item}
                </p>
              </div>
            </div>
          ))}

          <div className="mt-6 border border-[#C8EB00]/30 bg-[#C8EB00] p-6 text-[#0A1414]">
            <p className="font-garage text-[34px] font-black uppercase leading-none">
              Diamond Rated
            </p>
            <p className="mt-3 text-sm leading-6">
              Recognised for academic quality, student experience and strong
              educational standards.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
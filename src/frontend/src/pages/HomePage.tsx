import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppContext } from "@/context/AppContext";
import { useNavigate } from "@tanstack/react-router";
import { BookOpen, CalendarDays, Clock, FileText } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const infoCards = [
  {
    icon: FileText,
    title: "IMPORTANT ANNOUNCEMENTS",
    items: [
      "Results for MBA Batch 2026-28 are now available.",
      "Candidates must complete document verification within 7 days of selection.",
      "Waitlisted candidates will be notified by April 15, 2026.",
      "Contact admissions@sibm.edu.in for queries.",
    ],
  },
  {
    icon: Clock,
    title: "ADMISSION TIMELINE 2026-28",
    items: [
      "Application Window: Jan 10 – Mar 1, 2026",
      "SNAP / PI Rounds: Feb – Mar 2026",
      "Results Declared: April 1, 2026",
      "Commencement of Programme: June 2026",
    ],
  },
  {
    icon: BookOpen,
    title: "REQUIRED DOCUMENTS",
    items: [
      "10th & 12th Mark Sheets (attested copies)",
      "Graduation Degree / Provisional Certificate",
      "SNAP Score Card 2025",
      "Work Experience Certificate (if applicable)",
    ],
  },
];

export function HomePage() {
  const { setApplicationNumber } = useAppContext();
  const [appNum, setAppNum] = useState("");
  const [dob, setDob] = useState("");
  const navigate = useNavigate();

  const handleViewResult = () => {
    setApplicationNumber(appNum || "SIBM2026001");
    navigate({ to: "/result" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* Hero */}
      <section
        className="relative py-20 px-4"
        style={{
          background:
            "linear-gradient(135deg, #7A1520 0%, #9B1C2A 40%, #B0232F 70%, #c94050 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-lg mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-[#9B1C2A] tracking-wide">
                CHECK YOUR APPLICATION RESULTS
              </h1>
              <p className="text-sm text-gray-500 mt-1 font-medium">
                Batch 2026-28
              </p>
              <div className="mt-2 h-0.5 w-16 bg-[#9B1C2A] mx-auto rounded-full" />
            </div>

            <div className="space-y-4">
              <div data-ocid="portal.input">
                <Label
                  htmlFor="appNumber"
                  className="text-sm font-semibold text-gray-700"
                >
                  Application Number
                </Label>
                <Input
                  id="appNumber"
                  placeholder="Enter Application Number"
                  value={appNum}
                  onChange={(e) => setAppNum(e.target.value)}
                  className="mt-1 border-gray-300 focus:border-[#9B1C2A] focus:ring-[#9B1C2A]"
                />
              </div>

              <div>
                <Label
                  htmlFor="dob"
                  className="text-sm font-semibold text-gray-700 flex items-center gap-1"
                >
                  <CalendarDays className="h-4 w-4" />
                  Date of Birth
                </Label>
                <Input
                  id="dob"
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="mt-1 border-gray-300 focus:border-[#9B1C2A]"
                />
              </div>

              <Button
                onClick={handleViewResult}
                className="w-full bg-[#9B1C2A] hover:bg-[#7A1520] text-white font-bold py-3 text-base tracking-wide transition-all duration-200 mt-2"
                data-ocid="portal.primary_button"
              >
                VIEW RESULT
              </Button>
            </div>

            <p className="text-xs text-gray-400 text-center mt-4">
              For queries contact: admissions@sibm.edu.in
            </p>
          </div>
        </motion.div>
      </section>

      {/* Info Cards */}
      <section className="flex-1 bg-gray-50 py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-bold text-center text-gray-800 mb-8">
            Admissions Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {infoCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
                data-ocid={`info.card.${i + 1}`}
              >
                <div className="bg-[#9B1C2A] px-5 py-3 flex items-center gap-2">
                  <card.icon className="h-4 w-4 text-white/80" />
                  <h3 className="text-white text-sm font-bold tracking-wide">
                    {card.title}
                  </h3>
                </div>
                <ul className="px-5 py-4 space-y-2">
                  {card.items.map((item) => (
                    <li key={item} className="text-sm text-gray-600 flex gap-2">
                      <span className="text-[#9B1C2A] font-bold mt-0.5">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

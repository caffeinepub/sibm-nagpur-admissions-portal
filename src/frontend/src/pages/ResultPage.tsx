import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/AppContext";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Printer } from "lucide-react";
import { motion } from "motion/react";

export function ResultPage() {
  const navigate = useNavigate();
  const { applicationNumber } = useAppContext();
  const appNum = applicationNumber || "SIBM2026001";

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <SiteHeader />

      <main className="flex-1 py-10 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Action bar */}
          <div className="flex items-center justify-between mb-6">
            <Button
              variant="outline"
              onClick={() => navigate({ to: "/" })}
              className="flex items-center gap-2 border-[#9B1C2A] text-[#9B1C2A] hover:bg-red-50"
              data-ocid="result.back_button"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <Button
              variant="outline"
              onClick={() => window.print()}
              className="flex items-center gap-2 text-gray-600"
              data-ocid="result.secondary_button"
            >
              <Printer className="h-4 w-4" />
              Print
            </Button>
          </div>

          {/* Letter paper */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white shadow-paper rounded-sm border border-gray-200"
            data-ocid="result.panel"
          >
            {/* Letter header stripe */}
            <div className="bg-[#9B1C2A] h-2 rounded-t-sm" />

            <div className="px-12 py-10">
              {/* Institution Header */}
              <div className="text-center border-b-2 border-[#9B1C2A] pb-6 mb-8">
                <h1 className="text-2xl font-bold text-[#9B1C2A] tracking-widest">
                  SIBM NAGPUR
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Symbiosis Institute of Business Management, Nagpur
                </p>
                <p className="text-xs text-gray-500">
                  Survey No. 654/2, Marunje Road, Hinjawadi, Nagpur – 411057
                </p>
                <p className="text-xs text-gray-500">
                  Tel: +91-20-2293-5100 | admissions@sibm.edu.in
                </p>
              </div>

              {/* Ref & Date */}
              <div className="flex justify-between text-sm text-gray-700 mb-6">
                <div>
                  <span className="font-semibold">Ref No:</span>{" "}
                  SIBM/NGP/ADM/2026/{appNum}
                </div>
                <div>
                  <span className="font-semibold">Date:</span> April 1, 2026
                </div>
              </div>

              {/* Subject */}
              <div className="mb-6">
                <p className="text-sm font-bold text-center text-[#9B1C2A] uppercase tracking-wide border border-[#9B1C2A] inline-block px-4 py-1 rounded">
                  ADMISSION RESULT – BATCH 2026-28
                </p>
              </div>

              {/* Recipient */}
              <div className="mb-6 text-sm text-gray-800">
                <p>To,</p>
                <p className="font-bold text-base mt-1">ANSH ARYA</p>
                <p className="text-gray-600">
                  Application Number:{" "}
                  <span className="font-semibold">{appNum}</span>
                </p>
              </div>

              {/* Salutation */}
              <p className="text-sm text-gray-800 mb-4">Dear ANSH ARYA,</p>

              {/* Subject line */}
              <p className="text-sm text-gray-800 mb-5">
                <span className="font-semibold">Sub:</span> Re: Application for
                MBA Programme – Batch 2026-28
              </p>

              {/* Body */}
              <div className="space-y-4 text-sm text-gray-800 leading-relaxed">
                <p>
                  We sincerely appreciate your interest in the MBA Programme at
                  Symbiosis Institute of Business Management, Nagpur (SIBM
                  Nagpur) for the Batch 2026-28, and thank you for the time and
                  effort you invested in your application and the selection
                  process.
                </p>
                <p>
                  After a thorough and careful evaluation of all applications
                  received for the MBA Programme – Batch 2026-28, the Admissions
                  Committee has reviewed your performance in the SNAP
                  examination, Personal Interview (PI), Written Ability Test
                  (WAT), and the overall academic and professional profile. We
                  regret to inform you that we are unable to offer you admission
                  to the MBA Programme at SIBM Nagpur for the academic year
                  2026-28.
                </p>
                <p>
                  The selection process for the current batch was extremely
                  competitive, with a large number of highly qualified
                  candidates applying for a limited number of seats. The
                  decision was made solely on merit and the fit with the
                  programme's requirements, and we assure you that every
                  application was given fair and equal consideration.
                </p>
                <p>
                  We encourage you not to be disheartened by this outcome. We
                  would like to invite you to consider reapplying for the MBA
                  Programme in the next academic cycle (Batch 2027-29). Our
                  admissions team will be happy to provide guidance on
                  strengthening your application for future consideration.
                </p>
                <p>
                  We wish you the very best in all your future endeavours and
                  hope that you find the right opportunity to achieve your
                  academic and professional aspirations.
                </p>
              </div>

              {/* Closing */}
              <div className="mt-10 text-sm text-gray-800">
                <p>Yours sincerely,</p>
                <div className="mt-10 mb-2">
                  <div className="border-b border-gray-400 w-40" />
                </div>
                <p className="font-semibold">Admissions Committee</p>
                <p className="text-[#9B1C2A] font-bold">SIBM Nagpur</p>
                <p className="text-xs text-gray-500">
                  Symbiosis Institute of Business Management, Nagpur
                </p>
              </div>

              {/* Footer note */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-xs text-gray-400 text-center">
                  This is a computer-generated letter. For queries, contact
                  admissions@sibm.edu.in
                </p>
              </div>
            </div>

            {/* Bottom stripe */}
            <div className="bg-[#9B1C2A] h-1 rounded-b-sm" />
          </motion.div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

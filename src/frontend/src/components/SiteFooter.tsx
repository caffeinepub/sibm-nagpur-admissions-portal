export function SiteFooter() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);
  return (
    <footer className="bg-[#1a1a1a] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-semibold text-base mb-4">
            SIBM NAGPUR
          </h3>
          <p className="text-sm leading-relaxed">
            Symbiosis Institute of Business Management, Nagpur
            <br />
            Survey No. 654/2, Marunje Road
            <br />
            Hinjawadi, Nagpur – 411057
          </p>
          <p className="text-sm mt-3">📞 +91-20-2293-5100</p>
          <p className="text-sm">✉️ admissions@sibm.edu.in</p>
        </div>

        <div>
          <h3 className="text-white font-semibold text-base mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              "About SIBM",
              "MBA Programme",
              "Admissions 2026-28",
              "Faculty",
              "Research",
              "Alumni",
              "Contact Us",
            ].map((item) => (
              <li key={item}>
                <span className="hover:text-[#e05c6a] transition-colors cursor-pointer">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold text-base mb-4">
            Admissions 2026-28
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              "Application Process",
              "Selection Criteria",
              "Important Dates",
              "Fee Structure",
              "Scholarships",
              "Check Results",
            ].map((item) => (
              <li key={item}>
                <span className="hover:text-[#e05c6a] transition-colors cursor-pointer">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-500">
        <p>
          © {year} SIBM Nagpur. All rights reserved. | Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            className="hover:text-gray-300 underline"
            target="_blank"
            rel="noreferrer"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

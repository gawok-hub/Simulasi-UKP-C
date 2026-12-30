import React from 'react';

interface HeaderProps {
  totalQuestions: number;
  customLogo: string | null;
}

export const Header: React.FC<HeaderProps> = ({ totalQuestions, customLogo }) => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-[#0F2942] text-balance">
              Simulasi Ujian Kompetensi Pajak (UKP)
            </h1>
            <span className="text-xs sm:text-sm font-bold text-[#1D4ED8] tracking-wide uppercase whitespace-nowrap">
              Tingkat C
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Computer Based Test (CBT) · {totalQuestions} Soal · 180 Menit (3 Jam)
          </p>
        </div>

        <div className="shrink-0 self-end sm:self-center">
          {customLogo ? (
            <img
              src={customLogo}
              alt="Logo FISSINDO"
              referrerPolicy="no-referrer"
              className="h-14 sm:h-16 w-auto max-w-[230px] object-contain"
            />
          ) : (
            <div className="flex flex-col items-end select-none" aria-label="FISSINDO ID Finance Shared Services">
              <svg viewBox="0 0 340 108" className="h-14 sm:h-[66px] w-auto" xmlns="http://www.w3.org/2000/svg">
                <polygon points="18,6 37,6 28,45 9,45" fill="#E11D25" />
                <polygon points="44,6 63,6 54,45 35,45" fill="#E11D25" />
                <text
                  x="74"
                  y="42"
                  fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                  fontWeight="900"
                  fontStyle="italic"
                  fontSize="38"
                  letterSpacing="0.5"
                  fill="#CBD5E1"
                >
                  FISSINDO
                </text>
                <text
                  x="71"
                  y="39"
                  fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                  fontWeight="900"
                  fontStyle="italic"
                  fontSize="38"
                  letterSpacing="0.5"
                  fill="#2D3748"
                >
                  FISSINDO
                </text>
                <text
                  x="12"
                  y="61"
                  fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                  fontWeight="700"
                  fontSize="14.2"
                  letterSpacing="1.45"
                  fill="#DC2626"
                >
                  ID Finance Shared Services
                </text>
                <g transform="translate(68, 72)">
                  <rect x="0" y="0" width="52" height="31" rx="1.5" fill="#1E3A8A" />
                  <text
                    x="26"
                    y="15"
                    textAnchor="middle"
                    fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                    fontWeight="900"
                    fontSize="13"
                    fill="#DC2626"
                  >
                    CA
                  </text>
                  <text
                    x="26"
                    y="22.5"
                    textAnchor="middle"
                    fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                    fontWeight="600"
                    fontSize="4.4"
                    fill="#FFFFFF"
                  >
                    Chartered Accountant
                  </text>
                  <text
                    x="26"
                    y="28.5"
                    textAnchor="middle"
                    fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                    fontWeight="800"
                    fontSize="5.3"
                    fill="#FFFFFF"
                  >
                    INDONESIA
                  </text>
                  <rect x="52" y="0" width="44" height="31" rx="1.5" fill="#DC2626" />
                  <circle cx="74" cy="14" r="7.5" fill="#FFFFFF" />
                  <text
                    x="74"
                    y="16.5"
                    textAnchor="middle"
                    fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                    fontWeight="900"
                    fontSize="6.5"
                    fill="#DC2626"
                  >
                    IAI
                  </text>
                  <text
                    x="74"
                    y="27"
                    textAnchor="middle"
                    fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                    fontWeight="600"
                    fontSize="3.4"
                    fill="#FFFFFF"
                  >
                    IKATAN AKUNTAN INDONESIA
                  </text>
                </g>
                <g transform="translate(182, 71)">
                  <path d="M2,10 C6,4 13,2 18,2 L18,16 C13,16 6,18 2,24 Z" fill="#D4CA1C" />
                  <path d="M2,24 C6,18 13,16 18,16 L18,32 C11,30 5,27 2,24 Z" fill="#64748B" />
                  <text
                    x="23"
                    y="14"
                    fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                    fontWeight="700"
                    fontSize="7.5"
                    fill="#475569"
                  >
                    Chartered
                  </text>
                  <text
                    x="23"
                    y="22"
                    fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                    fontWeight="700"
                    fontSize="7.5"
                    fill="#475569"
                  >
                    Accountants
                  </text>
                  <text
                    x="23"
                    y="30"
                    fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                    fontWeight="700"
                    fontSize="7.5"
                    fill="#D4CA1C"
                  >
                    Worldwide
                  </text>
                  <line x1="78" y1="8" x2="78" y2="30" stroke="#D4CA1C" strokeWidth="1" />
                  <text
                    x="84"
                    y="18"
                    fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                    fontWeight="600"
                    fontSize="7.2"
                    fill="#64748B"
                  >
                    Network
                  </text>
                  <text
                    x="84"
                    y="27"
                    fontFamily="Plus Jakarta Sans, Arial, sans-serif"
                    fontWeight="600"
                    fontSize="7.2"
                    fill="#64748B"
                  >
                    Member
                  </text>
                </g>
              </svg>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

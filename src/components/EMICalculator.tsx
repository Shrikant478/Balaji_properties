import { useMemo, useState } from 'react';

function formatINR(num: number) {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(num));
}

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(5000000); // in Rs
  const [rate, setRate] = useState(8.5); // annual %
  const [tenure, setTenure] = useState(20); // years

  const { emi, totalInterest, totalPayment, principalPct } = useMemo(() => {
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;
    const emiVal =
      monthlyRate === 0
        ? loanAmount / months
        : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);
    const total = emiVal * months;
    const interest = total - loanAmount;
    return {
      emi: emiVal,
      totalInterest: interest,
      totalPayment: total,
      principalPct: (loanAmount / total) * 100,
    };
  }, [loanAmount, rate, tenure]);

  return (
    <section id="emi-calculator" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-block text-amber-600 text-xs font-bold tracking-[0.3em] uppercase mb-3">
            — Free Tool —
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Home Loan EMI Calculator
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-lg">
            Plan your budget instantly. Calculate your monthly EMI before booking a site visit.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 bg-gradient-to-br from-slate-50 to-amber-50/40 rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm">
          {/* Inputs */}
          <div className="space-y-8">
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="font-semibold text-slate-700">Loan Amount</label>
                <span className="font-bold text-amber-600 text-lg">₹{formatINR(loanAmount)}</span>
              </div>
              <input
                type="range"
                min={500000}
                max={30000000}
                step={100000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full accent-amber-500 h-2 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>₹5 L</span>
                <span>₹3 Cr</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="font-semibold text-slate-700">Interest Rate</label>
                <span className="font-bold text-amber-600 text-lg">{rate.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min={6}
                max={15}
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-amber-500 h-2 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>6%</span>
                <span>15%</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="font-semibold text-slate-700">Loan Tenure</label>
                <span className="font-bold text-amber-600 text-lg">{tenure} Years</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="w-full accent-amber-500 h-2 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>1 Yr</span>
                <span>30 Yrs</span>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col justify-between">
            <div>
              <div className="text-amber-400 text-xs font-bold tracking-[0.25em] uppercase mb-2">
                Monthly EMI
              </div>
              <div className="font-serif text-4xl md:text-5xl font-bold mb-8">
                ₹{formatINR(emi)}
                <span className="text-lg text-slate-400 font-sans">/month</span>
              </div>

              {/* Bar visualization */}
              <div className="w-full h-4 rounded-full bg-slate-700 overflow-hidden flex mb-4">
                <div
                  className="h-full bg-amber-500"
                  style={{ width: `${principalPct}%` }}
                ></div>
                <div className="h-full bg-blue-500 flex-1"></div>
              </div>
              <div className="flex justify-between text-xs text-slate-400 mb-8">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                  Principal
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
                  Interest
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-700">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Principal Amount</div>
                  <div className="font-bold text-lg">₹{formatINR(loanAmount)}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-1">Total Interest</div>
                  <div className="font-bold text-lg">₹{formatINR(totalInterest)}</div>
                </div>
                <div className="col-span-2">
                  <div className="text-xs text-slate-400 mb-1">Total Payment</div>
                  <div className="font-bold text-xl text-amber-400">₹{formatINR(totalPayment)}</div>
                </div>
              </div>
            </div>

            <a
              href="#contact"
              className="mt-8 block text-center py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-xl transition-colors"
            >
              Get Loan Assistance from Prasanth
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MessySpreadsheet() {
    return (
        <div className="w-full h-full bg-white p-4 overflow-hidden">
            {/* Excel-like header */}
            <div className="mb-2 flex items-center gap-2 border-b border-gray-300 pb-2">
                <div className="text-xs font-bold text-gray-700">📊 Q4_Sales_FINAL_v3_UPDATED.xlsx</div>
            </div>

            {/* Messy spreadsheet grid */}
            <div className="space-y-0.5">
                {/* Header row */}
                <div className="grid grid-cols-8 gap-0.5">
                    <div className="bg-gray-200 p-1 text-[8px] font-bold border border-gray-400">A</div>
                    <div className="bg-gray-200 p-1 text-[8px] font-bold border border-gray-400">B</div>
                    <div className="bg-gray-200 p-1 text-[8px] font-bold border border-gray-400">C</div>
                    <div className="bg-gray-200 p-1 text-[8px] font-bold border border-gray-400">D</div>
                    <div className="bg-gray-200 p-1 text-[8px] font-bold border border-gray-400">E</div>
                    <div className="bg-gray-200 p-1 text-[8px] font-bold border border-gray-400">F</div>
                    <div className="bg-gray-200 p-1 text-[8px] font-bold border border-gray-400">G</div>
                    <div className="bg-gray-200 p-1 text-[8px] font-bold border border-gray-400">H</div>
                </div>

                {/* Row 1 - Messy headers */}
                <div className="grid grid-cols-8 gap-0.5">
                    <div className="bg-yellow-200 p-1 text-[7px] border border-gray-400 font-bold">Region</div>
                    <div className="bg-yellow-300 p-1 text-[7px] border border-gray-400 font-bold">Q1 Sales</div>
                    <div className="bg-yellow-200 p-1 text-[7px] border border-gray-400 font-bold">Q2</div>
                    <div className="bg-lime-200 p-1 text-[7px] border border-gray-400 font-bold">Quarter 3</div>
                    <div className="bg-yellow-300 p-1 text-[7px] border border-gray-400 font-bold">Q4 FINAL</div>
                    <div className="bg-orange-200 p-1 text-[7px] border border-gray-400 font-bold">TOTAL???</div>
                    <div className="bg-red-100 p-1 text-[7px] border border-gray-400 font-bold">% Change</div>
                    <div className="bg-blue-100 p-1 text-[7px] border border-gray-400 font-bold">Notes</div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-8 gap-0.5">
                    <div className="bg-white p-1 text-[7px] border border-gray-400">North</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">$45,234</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">52100</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">$48,900</div>
                    <div className="bg-green-100 p-1 text-[7px] border border-gray-400 font-bold">$51,200</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400 text-red-600">#REF!</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">12%</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">CHECK THIS</div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-8 gap-0.5">
                    <div className="bg-white p-1 text-[7px] border border-gray-400">South</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">38900</div>
                    <div className="bg-pink-100 p-1 text-[7px] border border-gray-400">$41,500</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">43200</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">$39,800</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">163,400</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400 text-red-600">#VALUE!</div>
                    <div className="bg-yellow-100 p-1 text-[7px] border border-gray-400">Updated Mon</div>
                </div>

                {/* Row 4 */}
                <div className="grid grid-cols-8 gap-0.5">
                    <div className="bg-white p-1 text-[7px] border border-gray-400">East</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">$67,500</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">$71,200</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">69800</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">$73,100</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">281600</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">8.3%</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                </div>

                {/* Row 5 */}
                <div className="grid grid-cols-8 gap-0.5">
                    <div className="bg-white p-1 text-[7px] border border-gray-400">West</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">$55,300</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">58900</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">$62,100</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">64500</div>
                    <div className="bg-orange-100 p-1 text-[7px] border border-gray-400 font-bold">240,800</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">16.6</div>
                    <div className="bg-red-100 p-1 text-[7px] border border-gray-400">VERIFY!!!</div>
                </div>

                {/* Row 6 - Empty with random data */}
                <div className="grid grid-cols-8 gap-0.5">
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                </div>

                {/* Row 7 - Total row */}
                <div className="grid grid-cols-8 gap-0.5">
                    <div className="bg-blue-200 p-1 text-[7px] border border-gray-400 font-bold">TOTAL</div>
                    <div className="bg-blue-100 p-1 text-[7px] border border-gray-400 font-bold">206,934</div>
                    <div className="bg-blue-100 p-1 text-[7px] border border-gray-400 font-bold">$223,700</div>
                    <div className="bg-blue-100 p-1 text-[7px] border border-gray-400 font-bold">224,000</div>
                    <div className="bg-blue-200 p-1 text-[7px] border border-gray-400 font-bold">$228,600</div>
                    <div className="bg-blue-100 p-1 text-[7px] border border-gray-400 text-red-600 font-bold">#REF!</div>
                    <div className="bg-blue-100 p-1 text-[7px] border border-gray-400 font-bold">?</div>
                    <div className="bg-red-200 p-1 text-[7px] border border-gray-400 font-bold">FIX FORMULAS</div>
                </div>

                {/* Row 8 - Random scattered data */}
                <div className="grid grid-cols-8 gap-0.5">
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-yellow-100 p-1 text-[7px] border border-gray-400">temp calc</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-pink-100 p-1 text-[7px] border border-gray-400">reminder</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-green-100 p-1 text-[7px] border border-gray-400">approved</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                </div>

                {/* Row 9 */}
                <div className="grid grid-cols-8 gap-0.5">
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">last year:</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">$195,400</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">growth %:</div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400">17%???</div>
                    <div className="bg-orange-100 p-1 text-[7px] border border-gray-400">DOUBLE CHECK</div>
                </div>

                {/* Row 10 */}
                <div className="grid grid-cols-8 gap-0.5">
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                    <div className="bg-white p-1 text-[7px] border border-gray-400"></div>
                </div>
            </div>

            {/* Chaos indicators */}
            <div className="mt-2 space-y-1">
                <div className="text-[8px] text-red-600 font-semibold">⚠️ 3 Formula Errors Found</div>
                <div className="text-[8px] text-orange-600">⚠️ Inconsistent formatting detected</div>
                <div className="text-[8px] text-yellow-700">⚠️ Manual calculations required</div>
            </div>
        </div>
    );
}

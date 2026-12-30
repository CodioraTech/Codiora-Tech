import { useState } from 'react';
import Button from '@/components/ui/Button';

/**
 * Interactive illustrative workflow effort estimator.
 * Helps teams model manual weekly hours spent on repetitive tasks without
 * promising guaranteed financial savings.
 */
export default function RoiCalculator() {
    const [teamMembers, setTeamMembers] = useState(4);
    const [hoursPerPerson, setHoursPerPerson] = useState(6);
    const [hourlyRate, setHourlyRate] = useState(25);

    const weeklyManualHours = teamMembers * hoursPerPerson;
    const annualManualHours = weeklyManualHours * 50;
    const illustrativeAnnualCost = annualManualHours * hourlyRate;

    return (
        <div className="bg-white border border-line rounded-3xl p-7 sm:p-10 shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-6">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                            Illustrative Effort Estimator
                        </span>
                        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-forest mt-1.5">
                            Estimate manual workflow time
                        </h3>
                        <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                            Adjust the sliders to calculate how many hours your team currently spends on repetitive manual coordination before scoping an automation build.
                        </p>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <div className="flex justify-between text-sm font-medium text-forest mb-2">
                                <label htmlFor="calc_team">Team members performing the workflow</label>
                                <span className="font-heading font-bold">{teamMembers} people</span>
                            </div>
                            <input
                                id="calc_team"
                                type="range"
                                min="1"
                                max="25"
                                value={teamMembers}
                                onChange={(e) => setTeamMembers(Number(e.target.value))}
                                className="w-full accent-[#17221B] cursor-pointer"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between text-sm font-medium text-forest mb-2">
                                <label htmlFor="calc_hours">Repetitive manual hours / person / week</label>
                                <span className="font-heading font-bold">{hoursPerPerson} hrs/wk</span>
                            </div>
                            <input
                                id="calc_hours"
                                type="range"
                                min="1"
                                max="25"
                                value={hoursPerPerson}
                                onChange={(e) => setHoursPerPerson(Number(e.target.value))}
                                className="w-full accent-[#17221B] cursor-pointer"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between text-sm font-medium text-forest mb-2">
                                <label htmlFor="calc_rate">Estimated internal blended hourly cost (USD)</label>
                                <span className="font-heading font-bold">${hourlyRate}/hr</span>
                            </div>
                            <input
                                id="calc_rate"
                                type="range"
                                min="10"
                                max="150"
                                step="5"
                                value={hourlyRate}
                                onChange={(e) => setHourlyRate(Number(e.target.value))}
                                className="w-full accent-[#17221B] cursor-pointer"
                            />
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 bg-forest text-white rounded-3xl p-7 border border-forest-soft space-y-5">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-lime-brand text-[11px] font-semibold uppercase tracking-wider">
                        Current Manual Baseline
                    </span>

                    <div>
                        <p className="text-xs text-white/70">Estimated annual manual time (50 wks)</p>
                        <p className="font-heading text-3xl sm:text-4xl font-bold text-lime-brand mt-1">
                            {annualManualHours.toLocaleString()} hours
                        </p>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                        <p className="text-xs text-white/70">Illustrative internal time cost</p>
                        <p className="font-heading text-2xl font-bold text-white mt-1">
                            ${illustrativeAnnualCost.toLocaleString()} / year
                        </p>
                    </div>

                    <p className="text-[11px] text-white/60 leading-relaxed">
                        For planning purposes only. Actual automation impact depends on workflow complexity, data quality, and human review requirements.
                    </p>

                    <Button href="/contact?service=AI%20Automation" variant="lime" size="md" arrow className="w-full">
                        Scope an Automation Workflow
                    </Button>
                </div>
            </div>
        </div>
    );
}

/**
 * Automatic Recurring Annual Cohort Schedule for Codiora Tech Engineering Internships.
 *
 * Scheduled annual application windows (Asia/Dhaka, UTC+6):
 * - January Cohort (Spring):    Open Nov 15 to Dec 25 (Closed outside this range)
 * - May Cohort (Summer):        Open Mar 20 to Apr 25 (Closed outside this range)
 * - September Cohort (Fall):    Open Jul 20 to Aug 25 (Closed outside this range)
 */

export const COHORT_INTAKES = [
    {
        id: 'january',
        badge: 'Intake 01',
        tag: 'Winter / Spring Batch',
        month: 'January',
        cohort: 'Spring Cohort',
        dates: 'January to April (16 Weeks)',
        windowLabel: 'Nov 15 to Dec 25',
        openStartLabel: 'Nov 15',
        openEndLabel: 'Dec 25',
        openStart: { month: 11, day: 15 },
        openEnd: { month: 12, day: 25 },
        focus: 'Next.js Core Architecture, Cloud Microservices, High-Performance Frontends',
    },
    {
        id: 'may',
        badge: 'Intake 02',
        tag: 'Summer Batch',
        month: 'May',
        cohort: 'Summer Cohort',
        dates: 'May to August (16 Weeks)',
        windowLabel: 'Mar 20 to Apr 25',
        openStartLabel: 'Mar 20',
        openEndLabel: 'Apr 25',
        openStart: { month: 3, day: 20 },
        openEnd: { month: 4, day: 25 },
        focus: 'Enterprise AI Agents, LLM RAG Pipelines, Vector DBs & Python Backends',
    },
    {
        id: 'september',
        badge: 'Intake 03',
        tag: 'Autumn / Fall Batch',
        month: 'September',
        cohort: 'Fall Cohort',
        dates: 'September to December (16 Weeks)',
        windowLabel: 'Jul 20 to Aug 25',
        openStartLabel: 'Jul 20',
        openEndLabel: 'Aug 25',
        openStart: { month: 7, day: 20 },
        openEnd: { month: 8, day: 25 },
        focus: 'Distributed Systems, High-Throughput APIs, Kubernetes & Cloud DevOps',
    },
];

const DAYS_IN_MONTH = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function toDayOfYear(month, day) {
    let total = day;
    for (let m = 1; m < month; m += 1) {
        total += DAYS_IN_MONTH[m];
    }
    return total;
}

export function getDhakaMonthDay(date = new Date()) {
    try {
        const parts = new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Dhaka',
            month: 'numeric',
            day: 'numeric',
        }).formatToParts(date);

        const month = Number(parts.find((p) => p.type === 'month')?.value || date.getUTCMonth() + 1);
        const day = Number(parts.find((p) => p.type === 'day')?.value || date.getUTCDate());
        return { month, day };
    } catch {
        return {
            month: date.getUTCMonth() + 1,
            day: date.getUTCDate(),
        };
    }
}

export function isWithinAnnualWindow(month, day, start, end) {
    const current = month * 100 + day;
    const startVal = start.month * 100 + start.day;
    const endVal = end.month * 100 + end.day;

    if (startVal <= endVal) {
        return current >= startVal && current <= endVal;
    }
    // Handles windows that cross Dec -> Jan if ever configured
    return current >= startVal || current <= endVal;
}

export function evaluateCohortSchedule(date = new Date()) {
    const { month, day } = getDhakaMonthDay(date);
    const todayDoy = toDayOfYear(month, day);

    const cohorts = COHORT_INTAKES.map((intake) => {
        const isOpen = isWithinAnnualWindow(month, day, intake.openStart, intake.openEnd);
        const startDoy = toDayOfYear(intake.openStart.month, intake.openStart.day);
        const daysUntilOpen = startDoy >= todayDoy ? startDoy - todayDoy : 365 - todayDoy + startDoy;

        return {
            ...intake,
            isOpen,
            daysUntilOpen: isOpen ? 0 : daysUntilOpen,
            statusLabel: isOpen ? 'Applications Open' : 'Applications Closed',
        };
    });

    const openCohort = cohorts.find((c) => c.isOpen) || null;
    const nextCohort = openCohort
        ? openCohort
        : [...cohorts].sort((a, b) => a.daysUntilOpen - b.daysUntilOpen)[0];

    const highlightedIndex = cohorts.findIndex((c) => c.id === nextCohort.id);

    return {
        cohorts,
        openCohort,
        nextCohort,
        anyOpen: Boolean(openCohort),
        highlightedIndex: highlightedIndex >= 0 ? highlightedIndex : 0,
    };
}

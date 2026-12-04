
function normalize(value) {
  return String(value ?? "").trim().toLowerCase();
}

function getDateString(year, month, day) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function isOperatingDay(calendar, dayName, isHoliday) {
  const setting = normalize(calendar);

  if (setting === "365 days") return true;

  if (setting === "public holidays off") return !isHoliday;

  if (
    setting === "sundays & holidays off" ||
    setting === "sundays and holidays off"
  ) {
    return dayName !== "Sunday" && !isHoliday;
  }

  return dayName !== "Sunday" && !isHoliday;
}

function isEmployeeAvailable(employee, date, dayName, availability, leaves) {
  const record = availability.find(
    item => normalize(item.employee) === normalize(employee.name)
  );

  const weeklyOff = record?.weeklyOff || "Sunday";
  const status = record?.status || "Available";

  const hasApprovedLeave = leaves.some(leave =>
    normalize(leave.employee) === normalize(employee.name) &&
    normalize(leave.status) === "approved" &&
    String(leave.startDate).slice(0, 10) <= date &&
    String(leave.endDate).slice(0, 10) >= date
  );

  return (
    normalize(employee.status) !== "inactive" &&
    normalize(status) === "available" &&
    normalize(weeklyOff) !== normalize(dayName) &&
    !hasApprovedLeave
  );
}

function getRequiredCoverage(process, brand, dayName) {
  const dailyMinimum = process.staffingByDay?.[dayName];

  if (
    dailyMinimum !== undefined &&
    dailyMinimum !== null &&
    dailyMinimum !== ""
  ) {
    return Math.max(1, Number(dailyMinimum) || 1);
  }

  const processMinimum = process.minimumCoverage ?? process.minCoverage;

  if (
    processMinimum !== undefined &&
    processMinimum !== null &&
    processMinimum !== ""
  ) {
    return Math.max(1, Number(processMinimum) || 1);
  }

  if (
    brand.minimumCoverage !== undefined &&
    brand.minimumCoverage !== null &&
    brand.minimumCoverage !== ""
  ) {
    return Math.max(1, Number(brand.minimumCoverage) || 1);
  }

  return 1;
}

function getDayName(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
  });
}

function isPublicHoliday(holidays, date) {
  return holidays.some(
    item => String(item.date).slice(0, 10) === date
  );
}

export function generateRoster({
  year,
  month,
  employees = [],
  brands = [],
  processes = [],
  allocations = [],
  availability = [],
  leaves = [],
  holidays = [],
}) {
  const roster = [];
  const conflicts = [];

  const daysInMonth = new Date(year, month, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const date = getDateString(year, month, day);
    const dayName = getDayName(date);
    const isHoliday = isPublicHoliday(holidays, date);
    const assignments = [];

    brands
      .filter(brand => normalize(brand.status) !== "inactive")
      .forEach(brand => {
        if (!isOperatingDay(brand.calendar, dayName, isHoliday)) return;

        const brandAllocations = allocations.filter(
          item => normalize(item.brand) === normalize(brand.name)
        );

        processes
          .filter(process => normalize(process.status) !== "inactive")
          .forEach(process => {
            if (
              !isOperatingDay(
                process.calendar || brand.calendar,
                dayName,
                isHoliday
              )
            ) return;

            const processAllocations = brandAllocations.filter(
              item => normalize(item.process) === normalize(process.name)
            );

            const requiredCoverage = getRequiredCoverage(process, brand, dayName);

            if (processAllocations.length === 0) {
              conflicts.push({
                date,
                brand: brand.name,
                process: process.name,
                message: "Missing employee allocation for this process.",
              });
              return;
            }

            const candidates = processAllocations
              .map(allocation => {
                const employee = employees.find(
                  item => normalize(item.name) === normalize(allocation.employee)
                );

                return employee ? { employee, allocation } : null;
              })
              .filter(Boolean)
              .filter(({ employee }) =>
                isEmployeeAvailable(
                  employee,
                  date,
                  dayName,
                  availability,
                  leaves
                )
              );

            candidates.sort((a, b) => {
              const priority = type => {
                const value = normalize(type);
                if (value === "primary") return 0;
                if (value === "backup") return 1;
                return 2;
              };

              return (
                priority(a.allocation.resourceType) -
                priority(b.allocation.resourceType)
              );
            });

            const uniqueCandidates = [
              ...new Map(
                candidates.map(item => [
                  normalize(item.employee.name),
                  item,
                ])
              ).values(),
            ];

            const selectedCandidates = uniqueCandidates.slice(
              0,
              requiredCoverage
            );

            selectedCandidates.forEach(({ employee, allocation }) => {
              assignments.push({
                employee: employee.name,
                brand: brand.name,
                process: process.name,
                pod: allocation.pod || employee.pod || "",
                resourceType: allocation.resourceType || "Primary",
              });
            });

            if (selectedCandidates.length < requiredCoverage) {
              conflicts.push({
                date,
                brand: brand.name,
                process: process.name,
                message: `Insufficient available staff. Required ${requiredCoverage}, assigned ${selectedCandidates.length}.`,
              });
            }
          });
      });

    let status = "Working Day";

    if (assignments.length === 0) {
      if (isHoliday) status = "Public Holiday";
      else if (dayName === "Sunday") status = "Sunday Off";
      else status = "No Scheduled Work";
    }

    roster.push({ date, day: dayName, status, assignments });
  }

  return { roster, conflicts };
}

export function validateRoster({
  roster = [],
  employees = [],
  brands = [],
  processes = [],
  allocations = [],
  availability = [],
  leaves = [],
  holidays = [],
}) {
  const conflicts = [];

  roster.forEach(day => {
    const date = day.date;
    const dayName = day.day || getDayName(date);
    const isHoliday = isPublicHoliday(holidays, date);

    brands
      .filter(brand => normalize(brand.status) !== "inactive")
      .forEach(brand => {
        if (!isOperatingDay(brand.calendar, dayName, isHoliday)) return;

        processes
          .filter(process => normalize(process.status) !== "inactive")
          .forEach(process => {
            if (
              !isOperatingDay(
                process.calendar || brand.calendar,
                dayName,
                isHoliday
              )
            ) return;

            const processAllocations = allocations.filter(
              item =>
                normalize(item.brand) === normalize(brand.name) &&
                normalize(item.process) === normalize(process.name)
            );

            const required = getRequiredCoverage(process, brand, dayName);

            const matchingAssignments = day.assignments.filter(
              item =>
                normalize(item.brand) === normalize(brand.name) &&
                normalize(item.process) === normalize(process.name)
            );

            const validAssignments = matchingAssignments.filter(item => {
              const employee = employees.find(
                person => normalize(person.name) === normalize(item.employee)
              );

              if (!employee) {
                conflicts.push({
                  date,
                  brand: brand.name,
                  process: process.name,
                  message: `${item.employee} is not found in the employee list.`,
                });
                return false;
              }

              const hasAllocation = processAllocations.some(
                allocation =>
                  normalize(allocation.employee) === normalize(employee.name)
              );

              if (!hasAllocation) {
                conflicts.push({
                  date,
                  brand: brand.name,
                  process: process.name,
                  message: `${employee.name} is not allocated to this brand and process.`,
                });
                return false;
              }

              if (
                !isEmployeeAvailable(
                  employee,
                  date,
                  dayName,
                  availability,
                  leaves
                )
              ) {
                conflicts.push({
                  date,
                  brand: brand.name,
                  process: process.name,
                  message: `${employee.name} is unavailable, on weekly off, or on approved leave.`,
                });
                return false;
              }

              return true;
            });

            const uniqueNames = new Set(
              validAssignments.map(item => normalize(item.employee))
            );

            if (uniqueNames.size < required) {
              conflicts.push({
                date,
                brand: brand.name,
                process: process.name,
                message: `Insufficient staffing. Required ${required}, assigned ${uniqueNames.size}.`,
              });
            }
          });
      });

    const seenAssignments = new Set();

    day.assignments.forEach(assignment => {
      const key = [
        normalize(assignment.employee),
        normalize(assignment.brand),
        normalize(assignment.process),
      ].join("|");

      if (seenAssignments.has(key)) {
        conflicts.push({
          date,
          brand: assignment.brand,
          process: assignment.process,
          message: `${assignment.employee} has a duplicate assignment to the same process.`,
        });
      } else {
        seenAssignments.add(key);
      }
    });
  });

  return conflicts;
}

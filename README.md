# RosterIQ – Smart Roster Management System

## 1. About the Project

RosterIQ is a web-based Smart Roster Management System that I developed for the Datastraw Technologies Full Stack AI Developer Internship Assessment.

The main purpose of this project is to make employee scheduling easier. In a company that handles different brands and processes, managing everyone's working days, weekly offs and leaves can become difficult.

I built this application to manage employees, brands, processes, pods and their allocations in one place. It also helps generate monthly rosters and identify staffing gaps.

## 2. Project Links

- **Live Application:** https://smart-roster-plannerr.vercel.app/
- **GitHub Repository:** https://github.com/gharvetanvi841-cloud/smart-roster-management-system

## 3. Technologies Used

- React.js – to build the user interface
- JavaScript – for application logic
- CSS – for styling
- Vite – for development and building
- Local Storage – to save application data in the browser
- Git and GitHub – for version control
- Vercel – for deployment

## 4. Main Features

- Dashboard to view workforce information.
- Add, edit and manage employees.
- Manage brands and their processes.
- Create and manage operational pods.
- Allocate employees to brands and processes.
- Manage employee availability and weekly offs.
- Manage employee leaves and public holidays.
- Generate monthly rosters.
- Configure brand operating calendars.
- View and filter roster information.
- Identify staffing gaps and scheduling conflicts.
- Make manual roster changes.
- Export roster data to CSV.
- Review conflicts before roster approval.
- Save data using browser Local Storage.

## 5. How to Run the Project

Follow these steps to run the application on your computer.

**Step 1: Clone the repository**

```bash
git clone https://github.com/gharvetanvi841-cloud/smart-roster-management-system.git
```

**Step 2: Open the project folder**

```bash
cd smart-roster-management-system
```

**Step 3: Install the required packages**

```bash
npm install
```

**Step 4: Start the application**

```bash
npm run dev
```

Open the local URL shown in the terminal.

**Step 5: Create a production build**

```bash
npm run build
```

No environment variables are currently required for this frontend version.

## 6. My Approach and Answers to the Assessment Questions

### Q1. How did you model employees, brands, processes, pods, and their relationships?

I kept employees, brands, processes, pods and allocations as separate data structures so that they can be managed independently.

An employee contains information about the person and their availability. A brand represents a client, and processes represent the work done for that brand. Pods are used to group employees into teams.

Allocations connect an employee with a particular brand, process and pod. I used primary and backup resource types to represent different kinds of assignments.

This approach makes it easier to add or update an allocation without changing the application's code.

### Q2. How does your system generate a roster and determine whether it satisfies the required constraints?

When the administrator selects a month and generates a roster, the application checks the available allocation and scheduling information.

The process I followed is:

1. First, it checks the selected month and dates.
2. It checks the brand's operating calendar.
3. It checks which employees are allocated to the brand and process.
4. It considers employee availability, weekly offs and approved leave.
5. It also considers applicable public holidays and staffing requirements.
6. It generates the roster using the available employees.
7. It identifies staffing gaps and displays conflicts that need attention.

The idea is not just to generate a schedule, but also to show when the required staffing is not available.

### Q3. How did you handle the difference between single-resource brands and brands with multiple employees?

I used employee allocations to manage this.

For a single-resource requirement, the roster uses the assigned employee. For a brand with multiple employees, the application can consider the other allocated employees and their resource types.

I used primary and backup allocations in the sample data. This also helped me test what happens when a primary employee becomes unavailable.

### Q4. What happens when an employee manages all processes for a brand but is unavailable on a required working day?

This is an important situation because one unavailable employee can affect the complete brand's coverage.

In my application, the roster checks whether another allocated employee is available. For example, I tested this with the TechZone brand by making its primary employee unavailable and checking the backup allocation.

If no eligible employee is available, the application identifies a staffing gap instead of treating the required work as covered.

### Q5. How does your system handle conflicting requirements or insufficient staffing?

The application has a Conflicts section where scheduling problems can be reviewed.

For example, if a process requires an employee but all allocated employees are unavailable, the application identifies the insufficient staffing issue.

The administrator can review the affected date, brand and process, and make changes to the roster or allocations.

I have focused on showing the problem clearly rather than silently treating an incomplete roster as valid. Some advanced conflict cases, such as overlapping shifts, still need further improvement.

### Q6. Which parts of the process did you automate, and which did you leave under human control? Why?

I automated the monthly roster generation and the checks for employee availability, weekly offs, leaves, holidays and staffing gaps supported by the application.

I kept manual roster editing and approval under administrator control.

I chose this approach because automatic scheduling can save time, but an operations manager should still be able to review the schedule and make a decision when a conflict occurs.

### Q7. If the company doubled its team and brand count, what would you change about your solution?

The current version uses React and browser Local Storage. This is suitable for my current project, but it would not be the best option for a much larger company.

If the team and brand count doubled, I would add a backend using Node.js and a database such as PostgreSQL.

I would also add user login, role-based access, better data validation and automated tests. This would make the application easier to maintain and support more users.

### Q8. If you had one additional week to work on this, what would you improve first?

I would first improve the roster generation and validation because these are the most important parts of the project.

I would also work on process-specific working calendars, overlapping assignment checks, better backup allocation and more test cases.

After that, I would improve the reporting features and work on backend database integration.

## 7. Assumptions and Current Limitations

While developing this project, I used fictional employee and brand information for sample data.

The current version is a frontend application and uses browser Local Storage to save data. It does not yet have a centralized backend database.

The application supports brand operating calendars and the availability and staffing checks implemented in the current version. More advanced rules, such as separate operating calendars for every process and overlapping shift validation, can be added in future development.

## 8. Future Improvements

If I continue working on RosterIQ, I would like to add:

- Backend and database integration.
- Login and role-based access.
- More advanced scheduling rules.
- Process-specific working calendars.
- Better overlapping assignment validation.
- Improved backup employee suggestions.
- More automated test cases.
- Detailed reports and notifications.

## 9. Developed By

**Name:** Tanvi Vikas Gharve

**Project Name:** RosterIQ – Smart Roster Management System

**Assessment:** Datastraw Technologies – Full Stack AI Developer Internship
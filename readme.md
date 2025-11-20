# Expense Tracker App - Developer Assignment

## 🎯 Assignment Overview

**Assignment Type:** Progressive Development Challenge
**Time Allocation:** Self-paced (recommended: 2-3 days)
**Evaluation:** Technical assessment for frontend developer position

This assignment evaluates your proficiency in building a progressive expense tracking application using modern React ecosystem tools. You will be assessed on your ability to work with React hooks, React Router, Tailwind CSS v4, shadcn/ui components, and localStorage for data persistence.

## 🛠️ Required Technologies

- **Build Tool**: Choose between Vite (recommended), RSBuild, or Create React App
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM
- **State Management**: React Hooks (useState, useEffect)
- **Data Persistence**: LocalStorage

## 📋 Branch Management Strategy

### **CRITICAL: Version Control Requirements**

Candidates must maintain separate branches for each version checkpoint. This allows evaluators to review your progression and ensures you can demonstrate each feature set independently.

#### Branch Naming Convention:
```

version1-[your-name]
version2-[your-name]
version3-[your-name]

````

#### Git Workflow:

**Step 1: Initialize Repository**
```bash
git init
git add .
git commit -m "Initial project setup"
git branch -M main
git remote add origin [your-repo-url]
git push -u origin main
````

**Step 2: Create Version 1 Branch**

```bash
git checkout -b version1-[your-name]
# Complete Version 1 features (Steps 1-25)
git add .
git commit -m "Complete Version 1: Basic Expense Tracker"
git push origin version1-[your-name]
```

**Step 3: Create Version 2 Branch**

```bash
# Create version2 FROM version1
git checkout version1-[your-name]
git checkout -b version2-[your-name]
# Complete Version 2 features (Steps 26-55)
git add .
git commit -m "Complete Version 2: Enhanced Tracker"
git push origin version2-[your-name]
```

**Step 4: Create Version 3 Branch**

```bash
# Create version3 FROM version2
git checkout version2-[your-name]
git checkout -b version3-[your-name]
# Complete Version 3 features (Steps 56-75)
git add .
git commit -m "Complete Version 3: Professional Finance Manager"
git push origin version3-[your-name]
```

**Step 5: Merge to Main (After All Versions Complete)**

```bash
git checkout main
git merge version3-[your-name]
git push origin main
```

---

## 🎨 Required Features

### Version 1: Basic Expense Tracker (Steps 1-25)

**Required Branch**: `version1-[your-name]`

**Core Features to Implement:**

- ✅ Add expenses with amount and description
- ✅ Display list of all expenses in cards
- ✅ Calculate and show total expenses
- ✅ Delete individual expense items
- ✅ Clear all expenses with confirmation dialog
- ✅ Persist data using localStorage
- ✅ Responsive design with Tailwind v4
- ✅ Form validation with proper error handling
- ✅ Use shadcn/ui components (Card, Button, Input, Form, AlertDialog)

**Completion Criteria:**

- All 25 steps must be completed
- Application must run without errors
- Data must persist on page refresh
- Design must be responsive on mobile and desktop

---

### Version 2: Enhanced Tracker (Steps 26-55)

**Required Branch**: `version2-[your-name]` (must be created from version1)

**Additional Features to Implement:**

- ✅ Multi-page application with React Router
- ✅ Navigation menu with active states
- ✅ Transaction types (Income/Expense)
- ✅ Filter transactions by type
- ✅ Search transactions by description
- ✅ Date tracking for each transaction
- ✅ Monthly summary statistics
- ✅ Category system for transactions
- ✅ Improved data display with shadcn Table
- ✅ Loading states with Skeleton components
- ✅ Sort transactions by date or amount
- ✅ Enhanced mobile responsive design

**Completion Criteria:**

- All Version 1 features must still be working
- Steps 26-55 must be completed
- Navigation between pages must be functional
- Filtering and search must work correctly

---

### Version 3: Professional Finance Manager (Steps 56-75)

**Required Branch**: `version3-[your-name]` (must be created from version2)

**Advanced Features to Implement:**

- ✅ Comprehensive dashboard with analytics
- ✅ Visual charts for expense patterns
- ✅ Dark/Light theme toggle
- ✅ Advanced date range filtering
- ✅ Category-wise expense breakdown
- ✅ Budget setting and tracking
- ✅ Export data to CSV/JSON
- ✅ Import previously exported data
- ✅ Keyboard shortcuts for quick actions
- ✅ Settings page with preferences
- ✅ Progress indicators for budgets
- ✅ Toast notifications for user actions
- ✅ Data backup system
- ✅ Performance optimizations

**Completion Criteria:**

- All Version 1 & 2 features must still be working
- Steps 56-75 must be completed
- Charts and analytics must display correctly
- Theme switching must be functional
- Export/Import must work properly

---

## 📝 Implementation Steps

### Initial Setup Phase (Steps 1-10)

**Step 1**: Create React Application
Candidates must choose and set up their preferred build tool - Vite (recommended for speed), RSBuild (for advanced configs), or CRA (familiar setup). The project must be named "expense-tracker"

**Step 2**: Install Tailwind CSS v4  
Install Tailwind CSS v4 with its new architecture. Follow the v4 installation guide for your chosen build tool.

**Step 3**: Configure Tailwind v4  
Set up Tailwind v4 configuration using the new CSS-based config approach. Configure content paths and enable native cascade layers.

**Step 4**: Initialize shadcn/ui  
Run the shadcn/ui init command to set up the component library. Choose your preferred style, base color, and CSS variables option.

**Step 5**: Configure shadcn Components Path  
Set up the components.json file with proper paths for where shadcn components will be installed (typically ./src/components/ui)

**Step 6**: Install Essential shadcn Components  
Install initial shadcn components: button, input, card, form, label, and toast

**Step 7**: Install React Router DOM  
Add react-router-dom package for navigation functionality

**Step 8**: Clean Project Structure  
Remove boilerplate files and organize folder structure with /pages, /components, /lib folders

**Step 9**: Setup Global Styles  
Configure global CSS with Tailwind v4 directives and shadcn's CSS variables for theming

**Step 10**: Create Layout Wrapper  
Build a root layout component that will wrap all pages with consistent spacing and container

### Basic Version Development (Steps 11-25)

**Step 11**: Install Additional shadcn Components  
Add: select, dialog, alert-dialog, separator

**Step 12**: Create App Container  
Set up main App component with shadcn Card as the primary container

**Step 13**: Add Header with Typography  
Use proper heading hierarchy with className utilities for the app title

**Step 14**: Initialize Expenses State  
Create useState hook for managing the main expenses array data

**Step 15**: Setup Form State Management  
Add individual state variables for form fields using useState

**Step 16**: Install shadcn Form Component  
Add the shadcn/ui form component with react-hook-form

**Step 17**: Build Expense Form Structure  
Create form using shadcn Form component with proper field wrappers

**Step 18**: Add Amount Input Field  
Implement shadcn Input component for amount with number type

**Step 19**: Add Description Input Field  
Implement shadcn Input component for description with validation

**Step 20**: Create Submit Button  
Use shadcn Button component with appropriate variant and loading states

**Step 21**: Implement Form Submission  
Create handler function for form submission with validation

**Step 22**: Display Expenses List  
Use shadcn Card components to display each expense item

**Step 23**: Add Delete Functionality  
Implement delete button using shadcn Button with destructive variant

**Step 24**: Setup LocalStorage Hook  
Create custom hook for localStorage operations with JSON parsing

**Step 25**: Add Clear All Feature  
Implement clear all with shadcn AlertDialog for confirmation

### Enhanced Version Development (Steps 26-55)

**Step 26**: Setup React Router Structure  
Configure BrowserRouter and create routing layout with outlet

**Step 27**: Install Navigation Components  
Add shadcn navigation-menu or tabs component

**Step 28**: Create Pages Directory  
Organize code into separate page components

**Step 29**: Build Navigation Bar  
Implement navigation using shadcn NavigationMenu with active states

**Step 30**: Create Home Page  
Extract and refactor main functionality into Home page component

**Step 31**: Create History Page  
Build History page with enhanced transaction list view

**Step 32**: Install shadcn Table Component  
Add table component for better transaction history display

**Step 33**: Update Data Model  
Enhance transaction object with type, date, and category fields

**Step 34**: Install shadcn RadioGroup  
Add RadioGroup component for income/expense selection

**Step 35**: Implement Transaction Types  
Add toggle between income and expense with visual indicators

**Step 36**: Install shadcn Badge Component  
Add badge component for displaying transaction categories

**Step 37**: Create Filter Component  
Build filter UI using shadcn ToggleGroup or Select components

**Step 38**: Add Filter Logic  
Implement filtering functionality for transaction types

**Step 39**: Install shadcn DatePicker  
Add date picker component for transaction dates

**Step 40**: Add Date to Transactions  
Include date selection in the form and display

**Step 41**: Calculate Balance  
Implement balance calculation considering income and expenses

**Step 42**: Create Stats Cards  
Use shadcn Card with different variants for statistics display

**Step 43**: Install shadcn ScrollArea  
Add ScrollArea for better list scrolling experience

**Step 44**: Implement Search State  
Add search functionality state management

**Step 45**: Install shadcn Command/Search  
Add command or search component for transaction search

**Step 46**: Build Search Feature  
Implement search filtering with debouncing

**Step 47**: Add Monthly Summary  
Calculate and display current month statistics

**Step 48**: Install shadcn Skeleton  
Add skeleton component for loading states

**Step 49**: Implement Loading States  
Show skeletons while data loads from localStorage

**Step 50**: Install shadcn Popover  
Add popover for additional transaction details

**Step 51**: Create Transaction Details View  
Show extended information in popover on click

**Step 52**: Add Sorting Options  
Implement sort functionality using shadcn Select

**Step 53**: Install shadcn Tooltip  
Add tooltips for better UX on interactive elements

**Step 54**: Enhance Mobile View  
Optimize all components for mobile responsiveness

**Step 55**: Add Animations  
Implement smooth transitions using Tailwind v4 animation utilities

### Professional Version Development (Steps 56-75)

**Step 56**: Create Dashboard Layout  
Build comprehensive dashboard using shadcn layout components

**Step 57**: Install shadcn Charts  
Add chart components or integrate with recharts for visualizations

**Step 58**: Build Analytics View  
Create visual representations of spending patterns

**Step 59**: Install shadcn Sheet  
Add sheet component for settings sidebar

**Step 60**: Create Settings Page  
Build settings page using Sheet with multiple sections

**Step 61**: Implement Category System  
Add comprehensive category management with icons

**Step 62**: Install shadcn Combobox  
Add combobox for category selection with search

**Step 63**: Add Dark Mode Toggle  
Implement theme switching using shadcn's built-in theming

**Step 64**: Setup Theme Provider  
Configure theme provider for system-wide dark mode

**Step 65**: Install shadcn Calendar  
Add calendar component for date range selection

**Step 66**: Create Date Range Filter  
Implement advanced date filtering with calendar

**Step 67**: Build Export Feature  
Create data export functionality with format options

**Step 68**: Install shadcn DropdownMenu  
Add dropdown menu for export options

**Step 69**: Add Import Feature  
Implement file upload and data import validation

**Step 70**: Create Budget Tracker  
Add budget setting and tracking with progress indicators

**Step 71**: Install shadcn Progress  
Add progress component for budget visualization

**Step 72**: Implement Notifications  
Add toast notifications for user actions

**Step 73**: Create Keyboard Shortcuts  
Add keyboard navigation using shadcn command palette

**Step 74**: Add Data Backup System  
Implement automatic backup with versioning

**Step 75**: Final Performance Optimization  
Implement memo, lazy loading, and code splitting

---

## 📤 Submission Requirements

### 1. **Source Code Repository**

Candidates must submit a Git repository containing:
- Complete React application with all three versions implemented
- Three separate branches: `version1-[your-name]`, `version2-[your-name]`, `version3-[your-name]`
- Main branch with the final merged code
- Clean commit history demonstrating progression through all versions

### 2. **README.md Documentation**

Your submission must include a comprehensive README.md with the following sections:

```markdown
# Expense Tracker - [Your Name]

## Overview

Brief description of the application

## Technologies Used

List all technologies and libraries

## Branch Structure

- version1-[name]: Basic expense tracker
- version2-[name]: Enhanced with routing and filters
- version3-[name]: Professional finance manager

## Installation

Step-by-step installation instructions

## Features by Version

### Version 1

- Feature list

### Version 2

- Feature list

### Version 3

- Feature list

## Additional Features

Any extra features you implemented

## Challenges Faced

Technical challenges and how you solved them

## Future Improvements

What you would add with more time
```

### 3. **Code Quality Standards**

Your code must meet the following quality standards:
- Clean, readable code with proper formatting
- Meaningful variable and function names
- Comments explaining complex logic
- Consistent coding style throughout
- No console errors or warnings in the browser console

---

## ⚠️ Important Notes

### Tailwind v4 Considerations

- Use new `@layer` directives
- Leverage native CSS cascade layers
- Utilize new v4 color system
- Apply new spacing scale if configured

### shadcn/ui Best Practices

- Always use shadcn components over custom ones
- Maintain consistent variant usage
- Follow shadcn's composition pattern
- Use CSS variables for theming

### Build Tool Recommendations

- **Vite**: Fast HMR, optimal for development (recommended)
- **RSBuild**: Better for complex configurations
- **CRA**: Familiar but slower than alternatives

### Version Compatibility Requirements

- **Version 2** must maintain all Version 1 features
- **Version 3** must maintain all Version 1 & 2 features
- Candidates must not break existing functionality when adding new features
- All previous features must be tested after each version completion

---

## ✅ Evaluation Criteria

### Technical Implementation (40%)

- Correct use of React hooks
- Proper state management
- Clean component architecture
- Effective use of shadcn/ui components
- Tailwind CSS v4 implementation

### Code Quality (25%)

- Readability and organization
- Proper naming conventions
- Error handling
- Code reusability

### Feature Completeness (25%)

- All required features implemented
- Features working as expected
- No breaking bugs
- Smooth user experience

### Version Control (10%)

- Proper branch management
- Clear commit messages
- Logical progression through versions
- Clean Git history

---

## 🚀 Getting Started Checklist

Before beginning the assignment, candidates should:

- [ ] Choose your build tool (Vite recommended)
- [ ] Create new React project
- [ ] Initialize Git repository
- [ ] Create `version1-[your-name]` branch
- [ ] Install Tailwind CSS v4
- [ ] Initialize shadcn/ui
- [ ] Start with Step 1
- [ ] Commit regularly with clear messages
- [ ] Complete Version 1 before moving to Version 2
- [ ] Create new branch from previous version before starting next version
- [ ] Update README with all required information
- [ ] Test all features across all versions before submission

---

## 📞 Questions and Clarifications

If you encounter questions during the assignment:

- **Technical requirements**: Refer to official documentation for the respective libraries
- **Branch management**: Review the Git workflow section above
- **Feature clarification**: Check the detailed implementation steps
- **Submission format**: Review the submission requirements section

**Note:** This is an assessment of your independent problem-solving abilities. Use official documentation and your best judgment for implementation decisions.

---

**Time Management Tip:** Commit your work regularly and ensure each version is complete before proceeding to the next!

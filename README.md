# User Management Application

A React TypeScript application for managing user data with CRUD operations, built with Vite, Material-UI, and react-hook-form.

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm installed

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development servers:**
   - **Terminal 1 - Development server:**
     ```bash
     npm run dev
     ```
     The app will be available at `http://localhost:5173`

   - **Terminal 2 - JSON Server (backend):**
     ```bash
     npm run server
     ```
     The API will be available at `http://localhost:3000`

3. **Build for production:**
   ```bash
   npm run build
   ```

## How to Add New Fields to the Form

### 1. Update the User Type
Edit [src/types/user.types.ts](src/types/user.types.ts) and add your new property:
```typescript
export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  // Add your new field here
  department?: string;
}
```

### 2. Add Field Configuration
Edit [src/config/userFormConfig.ts](src/config/userFormConfig.ts) and add a new field object to the `userFormFields` array:
```typescript
{
  name: "department",
  label: "Department",
  type: "text",
  required: false,
}
```

**Field configuration properties:**
- `name`: The property name in the User object (must match the Type definition)
- `label`: Display label in the form
- `type`: HTML input type (`text`, `email`, `tel`, `number`, `date`, etc.)
- `required`: Whether the field is mandatory

### 3. Update Database Schema
Edit [db.json](db.json) and ensure existing user objects include the new field with a default value.

The form will automatically render the new field and handle it in validation and submission.

## Design Decisions & Assumptions

### Architecture
- **Centralized Configuration:** Form fields are defined in a single config file ([userFormConfig.ts](src/config/userFormConfig.ts)) for easy maintenance and consistency
- **Component Separation:** UI logic is separated into reusable components (UserForm, UserTable, ConfirmDialog)
- **Type Safety:** Full TypeScript support for all components and data structures

### Form Handling
- **react-hook-form:** Used for efficient form state management with minimal re-renders
- **Yup Validation:** Schema-based validation generated dynamically from field configuration
- **Material-UI:** Consistent UI components following Material Design principles

### API Integration
- **axios:** Used for HTTP requests with interceptors capability
- **JSON Server:** Development backend using db.json as data store
- All API calls are centralized in [src/api/userService.ts](src/api/userService.ts)

### Assumptions
- All required fields are marked as `required: true` in config
- Email validation uses HTML5 email input type
- Phone validation uses tel input type (specific validation logic can be added)
- New records are assigned IDs by the backend (JSON Server auto-increments)
- The application assumes a stable backend connection

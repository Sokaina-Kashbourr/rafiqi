# Common Components

Reusable UI components used throughout the application.

## Usage

### Button

```tsx
import { Button } from '@/components/common'

// Basic usage
<Button variant="primary" size="md">Click Me</Button>

// With icons and loading state
<Button 
  variant="yellow" 
  size="lg"
  leftIcon={<Plus />}
  isLoading={loading}
  onClick={handleClick}
>
  Create Quiz
</Button>

// Variants: primary, secondary, danger, success, yellow, outline, ghost
// Sizes: sm, md, lg
```

### Input

```tsx
import { Input } from '@/components/common'
import { Mail } from 'lucide-react'

<Input
  label="Email Address"
  type="email"
  placeholder="Enter your email"
  leftIcon={<Mail className="h-4 w-4" />}
  error={errors.email}
  helperText="We'll never share your email"
/>
```

### Card

```tsx
import { Card } from '@/components/common'

<Card padding="lg" hover>
  <Card.Header>
    <h2>Card Title</h2>
  </Card.Header>
  <Card.Body>
    <p>Card content goes here</p>
  </Card.Body>
  <Card.Footer>
    <Button>Action</Button>
  </Card.Footer>
</Card>
```

### Badge

```tsx
import { Badge } from '@/components/common'

<Badge variant="success" size="md" dot>
  Active
</Badge>

// Variants: primary, success, warning, danger, info, yellow, gray
// Sizes: sm, md, lg
```

### Avatar

```tsx
import { Avatar } from '@/components/common'

<Avatar 
  src={user.image} 
  name={user.name}
  size="lg"
/>

// Sizes: xs, sm, md, lg, xl
```

### EmptyState

```tsx
import { EmptyState, Button } from '@/components/common'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

<EmptyState
  title="No data found"
  description="There are no items to display at this time."
  illustration={noDataIllustration}
  action={<Button onClick={handleRefresh}>Refresh</Button>}
/>
```

### Skeleton

```tsx
import { Skeleton } from '@/components/common'

// Single skeleton
<Skeleton variant="rectangle" width="100%" height="40px" />

// Text skeleton with multiple lines
<Skeleton variant="text" lines={3} />

// Card skeleton
<Skeleton variant="card" width="300px" height="200px" />
```

### Toast (via Context)

```tsx
import { useToast } from '@/context/ToastContext'

function MyComponent() {
  const { showSuccess, showError, showInfo, showWarning } = useToast()

  const handleSuccess = () => {
    showSuccess('Operation completed successfully!')
  }

  const handleError = () => {
    showError('Something went wrong!', 7000) // Custom duration
  }

  return (
    <div>
      <Button onClick={handleSuccess}>Show Success</Button>
      <Button onClick={handleError}>Show Error</Button>
    </div>
  )
}
```

**Note:** Wrap your app with `ToastProvider` in your root component:

```tsx
import { ToastProvider } from '@/context/ToastContext'

function App() {
  return (
    <ToastProvider>
      {/* Your app content */}
    </ToastProvider>
  )
}
```

## All Components

- `Button` - Reusable button with variants and sizes
- `Input` - Form input with labels, errors, and icons
- `Card` - Container component with header, body, footer
- `Badge` - Status indicator badges
- `Avatar` - Profile image with fallback
- `EmptyState` - Empty state with animation
- `Skeleton` - Loading placeholders
- `Toast` - Notification system (use via `useToast` hook)
- `Modal` - Modal dialog (already exists)
- `StatCard` - Statistics card (already exists)
- `ActivityItem` - Activity feed item (already exists)
- `ProtectedRoute` - Route protection (already exists)


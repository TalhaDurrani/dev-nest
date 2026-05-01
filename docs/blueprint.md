# **App Name**: Xtract AI

## Core Features:

- Glassmorphic Navigation: Sticky, pill-shaped navbar centered at the top, featuring 'XTRACT' logo, navigation links (Home, About, Blog, Contact), and a 'Book a call' call-to-action.
- Hero Section Display: Centered layout with a '[New] Automated Lead Generation' pill badge, massive gradient headline ('Intelligent Automation for Modern Businesses.'), descriptive subhead, and two prominent glass buttons.
- Dynamic Services Display: Bento-grid presentation of four staggered glass cards ('Workflow Automation', 'Task Bots', 'Sales & Marketing', 'Custom Projects'), each containing fake UI mockups resembling software dashboards.
- Sequential Process Visualization: Four-step sequential process section, including a crucial step for 'AI Development' with a simulated Python code block UI to illustrate technical processes.
- Case Studies & Benefits Grid: Display section featuring case studies with key impact metrics (e.g., '40% Less Inventory Waste') and a 3x2 grid of simple glass cards showcasing benefits with Lucide icons (e.g., 'Increased Productivity', 'Better Customer Experience').
- Interactive Pricing Tiers: A pricing section allowing users to toggle between 'Monthly' and 'Annually', presenting three distinct pricing tiers ('Starter', 'Pro', 'Enterprise'), with the 'Pro' tier visually highlighted by a subtle glowing border.
- Simulated Contact Form: A minimalist contact form (Name, Email, Service, Message) managed with React's useState. Upon submission, it simulates a 1.5-second loading state (spinner) before replacing the form with a sleek 'Message Sent!' success message, without any backend calls.

## Style Guidelines:

- Strict dark mode background: A deep, sophisticated dark blue-black (#010a23) for a modern and immersive base.
- Primary interactive color: A rich, deep blue (#0f1b4c) for key elements, calls-to-action, and active states.
- Accent color: A subtle, dark green (#031b09) used for highlights, complementary elements, and occasional glowing effects, offering a unique contrast.
- Secondary accent color: A dark blue shade (#040b34) used for sub-gradients, borders, and to add depth within the dark theme.
- Headline and body font: 'Inter' (sans-serif) for its modern, clean, and highly readable aesthetic, suitable for both large headings with tight tracking and general body text. Note: currently only Google Fonts are supported.
- Headings will utilize tight tracking (tracking-tight) and main headings will feature a gradient clipping effect (bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400).
- Exclusive use of Lucide React icons for a consistent, crisp, and modern iconography style throughout the application.
- Implement a strong 'glass' aesthetic for all interactive elements, including cards and the navigation bar, achieved with bg-white/[0.03], border border-white/[0.08], backdrop-blur-xl, and rounded-2xl.
- Subtle radial gradients utilizing the new color palette (emphasizing deep blues from #0f1b4c and #040b34, with hints of #031b09) positioned behind sections to replicate the desired Framer-style glows and add depth to the dark mode interface.
- Extensive use of Framer Motion for sophisticated scroll reveal animations across all major sections and elements, applying an initial state of opacity: 0, y: 20 and animating to opacity: 1, y: 0 to create a staggered, smooth, and engaging entry effect as users scroll, leveraging the full capacity of the library for UI fluidity.
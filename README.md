# Cardano Hub - Next.js Starter

This is a starter project for building a modern web application using Next.js, React, and ShadCN UI components.

## Project Structure

The project is structured as follows:

```
.
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js App Router pages and layouts
│   │   ├── globals.css      # Global CSS styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main page
│   ├── components/          # Reusable React components
│   │   ├── layout/          # Layout components (Header, Footer)
│   │   ├── sections/        # Page sections
│   │   └── ui/              # ShadCN UI components
│   └── lib/                 # Utility functions
├── next.config.mjs          # Next.js configuration
├── package.json             # Project dependencies and scripts
└── tailwind.config.ts       # Tailwind CSS configuration
```

## Tech Stack

This project uses the following tools and frameworks:

-   **[Next.js](https://nextjs.org/)**: A React framework for building server-side rendered and static web applications.
-   **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
-   **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that compiles to plain JavaScript.
-   **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
-   **[ShadCN UI](https://ui.shadcn.com/)**: A collection of re-usable components built using Radix UI and Tailwind CSS.
-   **[Lucide React](https://lucide.dev/)**: A beautiful and consistent icon library.

## Getting Started

To get started with this project, you'll need to have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed on your machine.

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    ```
2.  Navigate to the project directory:
    ```bash
    cd your-repo-name
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To run the project locally in development mode, use the following command:

```bash
npm run dev
```

This will start the development server at `http://localhost:3000`. You can now open this URL in your browser to see the application.

The page will auto-update as you make changes to the code.

### Building for Production

To build the application for production, run:

```bash
npm run build
```

This command will create an optimized production build of your application in the `.next` directory.

### Running in Production

To start the production server, use:

```bash
npm run start
```

This will serve the production-ready application.

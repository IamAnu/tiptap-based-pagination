# Tiptap Pagination App

This project is a React application that provides a document editing interface with pagination support. Users can create and manage multiple documents, navigate through pages, and utilize various editing tools.

## Features

- Create and manage multiple documents.
- Pagination support for navigating through document pages.
- Sidebar for document management and navigation.
- Toolbar for editing tools and formatting options.
- Responsive layout with a right sidebar for additional options.

## Installation

To get started with the project, follow these steps:

1. Clone the repository:

   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```
   cd tiptap-pagination-app
   ```

3. Install the dependencies:

   ```
   npm install
   ```

## Usage

To run the application, use the following command:

```
npm start
```

This will start the development server and open the application in your default web browser.

## Components

- **App.jsx**: The main component that manages the application state and renders other components.
- **Sidebar.jsx**: Contains options for creating new documents and navigating through the application.
- **DocumentHeader.jsx**: Displays the title of the currently active document.
- **DocumentTabs.jsx**: Manages the tabs for different documents being edited.
- **DocumentToolbar.jsx**: Provides tools for editing the document, such as formatting options.
- **DocumentContent.jsx**: Displays the content of the document and handles pagination.
- **DocumentFooter.jsx**: Shows the current page number and total pages, along with navigation controls.
- **RightSidebar.jsx**: Provides additional options or information related to the document or application.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.
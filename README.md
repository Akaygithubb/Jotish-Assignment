Jotish Frontend Assignment

Welcome to the Jotish Frontend Assignment! This project is built using modern web technologies to create a fully functional, responsive, and visually appealing application.

Project Overview

This is a React project with TypeScript, Tailwind CSS, and shadcn-ui for styling and UI components. The project is built with Vite as the development server and bundler for a fast and efficient development experience.

Technologies Used:

Vite: A fast build tool and development server for modern web projects.

TypeScript: A superset of JavaScript that adds static typing for better development experience.

React: A JavaScript library for building user interfaces.

shadcn-ui: A modern UI component library for React.

Tailwind CSS: A utility-first CSS framework for building custom designs quickly.

Functionalities

The Jotish Frontend Assignment consists of four key screens and functionalities:

1. Login Page

Users can log in by entering a username and password.

The correct credentials are:

Username: testuser

Password: Test123

On successful login, the user is redirected to the List Page.

2. List Page

After successful login, the user is directed to a page where a list of employee data is displayed.

The employee data is fetched from a provided REST API: https://backend.jotish.in/backend_dev/gettabledata.php.

The data is presented in a clean and well-structured layout.

3. Details Page

When an item from the list is clicked, the user is navigated to a new page that displays detailed information of the selected employee.

The page includes a camera capture button to allow the user to capture a photo.

Information displayed includes the employee's email, phone number, department, salary, age, and joining date.

4. Photo Result Page

After clicking the camera capture button on the Details Page, the captured photo is displayed on a new page.

Users can save or reset the captured image as needed.

Creative UI Elements:

Bar Graph: A button on the List Page that opens a new screen with a bar graph representing the salaries of the first 10 employees.

Map: Displays the locations of employees on a map, using their cities from the data.

How to Edit the Code

There are several ways to edit and work with the code:

1. Use Your Preferred IDE

You can work locally using your own development environment. Follow these steps to get started:

Step 1: Clone the Repository

Clone the repository using the project's Git URL:

git clone <YOUR_GIT_URL>
Step 2: Navigate to the Project Directory
cd <YOUR_PROJECT_NAME>
Step 3: Install Dependencies

Install the necessary dependencies by running:

npm install
Step 4: Start the Development Server

Start the development server with auto-reloading and an instant preview:

npm run dev
2. Edit Directly in GitHub

If you prefer, you can edit the files directly within GitHub:

Navigate to the file you want to edit.

Click the "Edit" button (pencil icon) at the top right of the file view.

Make your changes and commit them.

3. Use GitHub Codespaces

If you prefer working within GitHub, you can use GitHub Codespaces for a fully-featured development environment in the cloud:

Navigate to the main page of your repository.

Click the "Code" button (green button) near the top right.

Select the "Codespaces" tab.

Click on "New codespace" to launch a new Codespace environment.

Edit files directly within the Codespace, and commit and push your changes once you're done.

Deployment

To deploy this project, follow these steps:

Open your project dashboard.

Click on Share and then select Publish to deploy your project.

Custom Domain

You can also connect a custom domain to your project. Here's how:

Navigate to Project > Settings > Domains in your project dashboard.

Click Connect Domain and follow the instructions.

For more information, visit: Setting up a custom domain
.

Project Setup
Prerequisites

Before running the project, make sure you have the following installed:

Node.js (v14.x or later)

npm (v6.x or later)

You can install Node.js and npm using nvm
.

Installing Dependencies

To install the required dependencies, run:

npm install
Running the Development Server

To start the development server, run:

npm run dev

The app will be available at http://localhost:3000.

Building for Production

To build the app for production, run:

npm run build

This will create a dist folder with the optimized production build.

Running Tests

If you have any tests set up, you can run them with:

npm test
Contributing

We welcome contributions to improve this project! If you'd like to contribute, please follow these steps:

Fork the repository.

Create a new branch.

Make your changes and commit them.

Push your changes to your forked repository.

Create a pull request.

Please ensure your code follows the project's coding conventions and includes relevant tests.

License

This project is licensed under the MIT License - see the LICENSE
 file for details.
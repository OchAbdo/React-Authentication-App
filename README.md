# React Authentication App

## Description

This is a simple ReactJS authentication application that consumes two backend APIs:

-   **Sign In (Login)**
    
-   **Sign Up (Register)**
    

The application uses **Axios** for HTTP requests and handles authentication using JWT tokens.

----------

## Features

-   User Registration (Sign Up)
    
-   User Login (Sign In)
    
-   API integration using Axios
    
-   JWT token storage in localStorage
    
-   Clean project structure
    

----------

##  Technologies Used

-   ReactJS
    
-   React Router DOM
    
-   Axios
    
-   TailwindCSS
    

----------



## Installation

###  Clone the repository

`git clone https://github.com/OchAbdo/React-Authentication-App.git cd react-auth-app` 

### Install dependencies

`npm install` 

### Install Axios

`npm install axios` 

### Run the project

`npm run dev` 

----------

##  API Endpoints

The application consumes the following endpoints:

###  Login
```
POST /auth/signin` 

Body:
{ "email":  "user@example.com",  "password":  "password123"  } 
```
----------

### Sign Up
```
POST /auth/signup

Body:
{  "email":  "user@example.com",  "password":  "password123",  "firstname":  "John",  "lastname":  "Doe"  }
```

## Additional Resources

For more information about React, you can visit the official documentation:
[https://react.dev/](https://react.dev/)

For more information about Axios:
 [https://axios-http.com/](https://axios-http.com/)

For more information about React Router:
[https://reactrouter.com/](https://reactrouter.com/)
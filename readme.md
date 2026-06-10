why React: okay so when the facebook were written in php there was an issue with it that facebook couldnt update the data of the page dynamically so every time we click on some option that updates the data on the page the entire page has to reload/re-render to show the updatation which could lead the application to crash because of the repeatedly reloading of the pages so later they used the react in their frontend of the facebook and react is a open source library developed by meta aka facebook that uses a virtual DOM and this DOM works same as the main DOM but it does not update the entire DOM tree but only updates the part of the page that is being updated  so later it became so famous that now it has become a essentiality for the frontend   

//INSTALLATION
 for using the react here we are going to use vite with the react so for installing the react with the vite write a command in the terminal 

 npm create vite@latest 

 this command shall install the latest version of vite with react to your project file and itll ask some question during the setup fill all the detail neccessary

 if it throws any error like "npm not found or something like that write"

 npm i = to create the node_modules folder
 npm init -y for create the package.json file


 after all these run : "npm run dev" command and it shall give a u a local link to the main page here our main file would be the src>App.jsx here we could import all the props and componenets we wanna show in our main web poge of the website

vite = vite is just a helping hand to the react the react alone itself is just a raw code a library of javascript and it needs a helping tool for showing the output on the browser previously we used create-react-app (CRA) tool for executing the code on the browser but now we use vite instead of that and actually theres one more option availble which is quite famous in industry is called "NEXTJS" it is also a helping hand to react but it provides more features like routing etc which the vite lacks thats the reason when we use react+vite we have to install a third party routing tool called "react-router-dom" for the efficient routing 



components = a code that is getting repeated in the page and we dont want to write the code every single time for it so we make the component of that perticular code it could be button,navbar,footer or even a card we just have to put it in a components folder and export it so it could be accessible for the other folders and then we import and call that specific content there.



helpful extensions for the vs code 

1. prettier 
2. ES6 react/redux/react-native snippets // after installing this extension we would be able to display the basic component template after typing "rafce" then enter  



jsx = javscript with XML: gives the brain to the html code extension of the file should be .jsx and the only raw difference between jsx and html is that instead of class we use className here and we would be able to perform operations and we also could write javascript code inside the {} curly brackets and it shall work just fine.



import = to allow the package the properties to be used inside the file alaways import the packages,media,icons before using them in the code.


tailwindCSS = to style the react vite web pages we could use the raw CSS but also some other packages like tailwindCSS,materialUI, moduleCSS


installation: go to their site and click on the installation guide with the vite and u may find all the neccessayry commands we need to configure the tailwindcss with our the react and follow the steps shown there



passing properties/props

create a folder called "components" and make a file of your component like "Navbar" the first letter must be in capital 

# WAD Project
Name: Alarick Ong Tze Hou <br>
Module Group: L2<br>
<br> 
## Project Title
Please give a meaningful name for your application. <br>
LiveConcertTicketing
<br> 
## Key Features
List ***all features*** of your application.<br>
1. Register, Log In and Log out
2. Get All Events
3. Get Events by Name
5. Book Tickets
6. Seat Selections
7. Make Payment (Email Notification will be sent)
8. View Payment History
10. Create Events
11. Modify Event Details
12. Dynamic Price according to remaining ticket amount

## External APIs[^1] that you would like to use
4-day Weather Forecast
This API will retrieve Singapore's weather forecast for the next 4 days. It is Real-time data from the National Environment Agency (NEA) Meteorological Service Singapore (MSS).
I am planning to use it so that an alert will be shown to the organizer when outdoor events will be experiencing a bad weather. Necessary actions like changing venue to indoor can be performed 

## External APIs[^2] that you would like to use
CurrencyX Exchange Rates API
This is a light weight REST API that provides currency exchange rate, historical data, currency conversions, and exchange rate analytics through a clean JSON interface.
I am planning to use it to convert the price of the Tickets according to the region/country of the user
<br> 
## External node modules[^1] that you would like to use
Describe which node modules that you would like to use and how you would use them.<br>
NodeMailer
This node module is a email sending library for node.js
I would like to use NodeMailer for sending emails to user

## External node modules[^2] that you would like to use
Node-Cron
This node module allows tasks to be runned automatically.
I am planning to use it to check the amount of tickets left and change the price accordingly
<br>
## References
Put all the relevant reference links that you have used for your project.<br>
CurrencyX Exchange Rates API: [https://frankfurter.dev/](https://rapidapi.com/Ankurkonan/api/currencyx-exchange-rates-api)

4-day Weather Forecast: https://data.gov.sg/datasets?formats=API&sort=relevancy&resultId=d_f131f6e343bf8168e4057a04c4326a0a

Convert String ot ObjectId: https://stackoverflow.com/questions/6578178/node-js-mongoose-js-string-to-objectid-function
<br>
<br>
:warning: This repository includes gitignore file which will not commit certain files or folders (especially node_modules folder) for a node.js project into the repository.  
**Please do not remove the .gitignore file as it will help to minimize the size of the project in the repository.** 
<br>
[^1]: Note that you can still change them at the later stage of the project if you find new APIs or node modules.

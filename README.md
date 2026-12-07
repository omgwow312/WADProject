# WAD Project
Name: Alarick Ong Tze Hou <br>
Module Group: L2<br>
<br> 
## Project Title
LiveTix
<br> 
## Key Features
List ***all features*** of your application.<br>
| Function Number | Function Name | 
| -------- | -------- | 
| 1.  | [Register, Log In and Log Out](#1-register-log-in-and-log-out) |
| 2.  | [Get All Concerts](#2-get-all-concerts) |
| 3.  | [Get Concerts by Name](#3-get-concerts-by-name) |
| 4.  | [Book Tickets](#4-book-tickets) |
| 5.  | [Seat Selections](#5-seat-selections) |
| 6.  | [Make Payment](#6-make-payment) |
| 7.  | [View Payment History](#7-view-payment-history) |
| 8.  | [Create Concert](#8-create-concert) |
| 9.  | [Modify Concert Details](#9-modify-concert-details) |
| 10. | [Cancel Concert](#10-cancel-concert) |
| 11. | [Dynamic Pricing According to Remaining Ticket Amount](#11-dynamic-pricing-according-to-remaining-ticket-amount) |

### 1. Register, Log In and Log Out
User will be able to create an account by providing **username, password, email, country** and **Account Type**
> Account Type includes User and Organizer, only Organizer will be able to create Concerts

Users will be able to log in with username and password, a unique hashed token will be generated. Token will be requried for actions like booking tickets.
Users will also be able to log out with the unique token, the token will then be removed.

### 2. Get All Concerts
User will be able to retrieve an array of Concerts Object for all concerts. as For the Organizer field, only username of the organizer will be displayed

### 3. Get Concerts by Name
User will be able to search for concerts by name.
> The searching process is not case sensitive by using RegExp()

### 4. Book Tickets
>  Log in is required as token is needed.

User will be able to book tickets for a specific concert.
Initial status for booking is "incomplete"

### 5. Seat Selections
>  Log in is required as token is needed.

User will be able to select seats for each booking.
A seat field will then be added to the booking's document.
The Status will then be updated to "Seat Selected"

### 6. make payment
>  Log in is required as token is needed.

This function will checkout all the Bookings that status is "Seat Selected"
An email will be sent to the email account registered using nodemailer
Total Price will be calculated.
a document will be inserted into PaymentHistory Collection with an array consist of the bookings that are confirmed

### 7. View Payment History
>  Log in is required as token is needed.
user will be able to view their payment history, including the user's username

### 8. Create Concert
>  Log in is required as token is needed.
>  Only organizer account will be able to create concert.

Organizers will be able to create a new concert by providing relevant informations such as Concertname, Concert Description, Date, Time, Venue, Number of Tickets and Prices for each ticket.

### 9. Modify Concert Details
>  Log in is required as token is needed.
>  Only the owner of the Concert (The one who created it) will have the permission to modify details. If not an error message will be displayed

Organizers who created the concert will be able to cancel the concert

### 10. Cancel Concert
>  Log in is required as token is needed.
>  Only the owner of the Concert (The one who created it) will have the permission to cancel the concert. If not an error message will be displayed

Organizers who created the concert will be able to update the Concert details 

### 11. Dynamic Pricing According to Remaining Ticket Amount
>  Uses Node-cron module to set so that it runs once every minute
>  It will check for the remaining tickets of each concert and give promotion based on the amount of tickets left

This function is set to run every minutes, it will check the number of remaining tickets. 
If Ticket amount > 15, it will be original price.

If Ticket amount > 5 but <= 15, it will have 10% discount.

If Ticket amount >= 5, it will have 20% discount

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
NodeMailer
This node module is a email sending library for node.js
I would like to use NodeMailer for sending emails to user after payment is confirmed

## External node modules[^2] that you would like to use
Node-Cron
This node module allows tasks to be runned automatically.
I am planning to use it to check the amount of tickets left and change the price accordingly
<br>
## References
Put all the relevant reference links that you have used for your project.<br>

Published API Fern: https://alarick-ong-s-team.docs.buildwithfern.com/

CurrencyX Exchange Rates API: [https://frankfurter.dev/](https://rapidapi.com/Ankurkonan/api/currencyx-exchange-rates-api)

4-day Weather Forecast: https://data.gov.sg/datasets?formats=API&sort=relevancy&resultId=d_f131f6e343bf8168e4057a04c4326a0a

Convert String ot ObjectId: https://stackoverflow.com/questions/6578178/node-js-mongoose-js-string-to-objectid-function
<br>
<br>
:warning: This repository includes gitignore file which will not commit certain files or folders (especially node_modules folder) for a node.js project into the repository.  
**Please do not remove the .gitignore file as it will help to minimize the size of the project in the repository.** 
<br>
[^1]: Note that you can still change them at the later stage of the project if you find new APIs or node modules.

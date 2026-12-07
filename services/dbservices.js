const mongoose = require('mongoose');
const concert = require("../models/concert.js");
const user = require("../models/user.js");
const booking= require("../models/bookings.js");
const seat = require('../models/seat.js');
const PaymentHistory = require('../models/history.js');


let db = {
    async connect() {
        try {
            await mongoose.connect('mongodb://127.0.0.1:27017/ProjectDB');
            return "Connected to Mongo DB";
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error connecting to Mongo DB");
        }
    },

    //Token Management, login
    async updateToken(id,token) {
        try {
            await user.findByIdAndUpdate(id,{token:token});
            return;
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error at the server. Please try again later.");
        }
    },
    
    async checkToken(token) {
        try {
            let result = await user.findOne({token:token});
            return result;
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error at the server. Please try again later.");
        }
    },
    
    async removeToken(id){
        try{
            await user.findByIdAndUpdate(id, {$unset: {token: 1}});
            return;
        }
        catch(e){
            console.log(e.message);
            throw new Error("Error at the server, please try again later.")
        }
    },
    async getUser(username,password) {
        try {
            let result = await user.findOne({username: username, password: password});
            return result;
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error retrieving login credentials");
        }
    },
    //create Account
        async Create(username,password, Email, Country, accountType) {
        try {
            await user.create({
                username: username,
                Email: Email,
                Country: Country, 
                password: password,
                accountType: accountType
            });
            return "Account Created successfully, please login with your account";
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error creating account");
        }
    },

    //Main Functions

    //add concert
    async addConcert(name, description, NumberOfTickets, venue, Date, Time, price, organizerId) {
        try {
            let result = await user.findOne({_id: organizerId})
            console.log(result);
            if(result.accountType=="Organizer"){
                await concert.create({
                concertname: name,
                concertdescription: description,
                DateTime: {
                    date: Date,
                    time: Time,
                },
                Ticketsleft: Number(NumberOfTickets),
                Venue: venue,
                Price: Number(price),
                Organizer: organizerId
            });
            return `Concert name: ${name} has been added`;
            }
            else{
                return"Please use an organizer account to create event"
            }
            
        }
        catch(e) {
            console.log(e.message);
            throw new Error(`Concert name: ${name} was not added.`);
        }
    },
    async getAllConcerts() {
        try {
            let results = await concert.find().populate('Organizer', ['username']);
            return results;
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error retrieving concerts");
        }
    },
    async getconcertsByName(conditions) {
        try {
            let results = await concert.find(conditions).populate('Organizer', ['username']);
            return results;
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error retrieving Concerts");
        }
    },
// bookings
async BookingTicket(userID, ConcertName) {
        try {
            let results = await concert.findOne({concertname: ConcertName});
            if(results.Ticketsleft <= 0){
            await booking.create({
                Status: "Uncompleted",
                user: userID,
                concert: results,
            });
            await concert.findOneAndUpdate({concertname: ConcertName}, {Ticketsleft: results.Ticketsleft-1})
            return `Booking Successful`;
            }
            else{
                throw new Error("Tickets out of stock")
            }
        }
        catch(e) {
            console.log(e.message);
            throw new Error('Booking Failed');
        }
    },

    async seatSelection(BookingId, SeatId)
    {
        try{
            bookingid = new mongoose.Types.ObjectId(BookingId);
            seatid = new mongoose.Types.ObjectId(SeatId);
            let results = await booking.findOne({_id: bookingid});
            let targetseat = await seat.findOne({_id:seatid})
            if(results.Status == "Uncompleted" && targetseat.Status != "Occupied" && targetseat.concert.equals(results.concert)){
            let seatselected = await seat.findOneAndUpdate({
                _id: seatid
            },
            {
                Status: "Occupied"
            }
            );
            await booking.findOneAndUpdate({_id:bookingid}, {Status: "Seat Selected", Seat:seatselected.Seat})
            return `Seat Selection successful`;
            }
            else if(targetseat.Status == "Occupied"){
                throw new Error("this Seat is occupied")
            }
            else if(!targetseat.Concert.equals(results.concert)){
                throw new Error("Please select seats for the correct concert")
            }
            else{
                throw new Error("Something went wrong")
            }
        }
        catch(e) {
            console.log(e.message);
            throw new Error('Something went wrong');
        }
        },
    async PaymentConfirm(userId){
        try{
        let id= new mongoose.Types.ObjectId(userId)
        let PaymentList = await booking.find({user: id, Status: "Seat Selected"}).populate('concert', ['Price']).populate('user',['email']);
        var TotalPrice = 0;
        var BookingList=[]
        for(i=0; i<PaymentList.length; i++){
            TotalPrice += PaymentList[i].concert.promotedprice;
            BookingList.push(PaymentList[i]._id);
            await booking.findOneAndUpdate({_id: PaymentList[i]._id}, {Status: "Complete"});
        }

        let email = await user.findOne({_id: id});
        let ReturnObject = {
            price: TotalPrice,
            email: email.Email
        }

        await PaymentHistory.create({
            user: id,
            booking: BookingList,
            TotalPrice: TotalPrice
        })
    
        return ReturnObject;
    }
    catch(e){
        console.log(e.message);
        throw new Error("Error making Payment")
    }
},
async getPaymentHistory(userid){
    try {
        uid = new mongoose.Types.ObjectId(userid);
            let results = await PaymentHistory.find({user: uid}).populate('user',['username']).populate('booking', ["Seat"])
            return results;
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error retrieving Payment Histories");
        }
},

async modifyEvent(id, condition, userid){
    try{
        let CheckUser = await concert.findById(id)
        if(CheckUser.Organizer.equals(userid)){
        let result = await concert.findOneAndUpdate({_id: id},condition);
        if (!result) 
            {
                return "Unable to find Concert to update.";
            }
        else {
            return "Concert is updated!";
        }
        }
        else{
            return "You are not given the permission to update the details";
        }
        
    }
    catch(e){
            console.log(e.message);
            throw new Error("Error retrieving concerts");
    }
},

async DeleteConcert(id, userid){
    try{
        let CheckUser = await concert.findById(id);
        if(CheckUser.Organizer.equals(userid)){
            let result = await concert.findByIdAndDelete(id)
            if (!result) 
            {
                
                return "Unable to find concert";
            }
        else {
            return "Concert is deleted";
        }
        } 
        else{
             return "You are not given the permission to delete";
            }
        
    }
    catch(e){
            console.log(e.message);
            throw new Error("Error retrieving concerts");
    }
},

//Run every minute to check
async CheckTicket()
{
    try{

    let result = await concert.find();
    for(i=0; i<result.length; i++){
        if(result[i].Ticketsleft > 15)
        {
            await concert.findByIdAndUpdate(result[i]._id, {promotedprice: result[i].Price})
        }
        else if(result[i].Ticketsleft > 5 && result[i].Ticketsleft <= 15)
        {
            await concert.findByIdAndUpdate(result[i]._id, {promotedprice: result[i].Price*(90/100)})
        }
        else{
            await concert.findByIdAndUpdate(result[i]._id, {promotedprice: result[i].Price*(80/100)})
        }
    }

    }
    catch(e){
            console.log(e.message);
            throw new Error("Something went wrong");
    }
}

}


module.exports = db;

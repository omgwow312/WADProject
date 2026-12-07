const express = require('express');
const crypto = require('crypto');
const router = express.Router();

const cron = require('node-cron');
const sendEmail = require("./mailer");

router.use(express.urlencoded({
    extended: true
}));

const db = require("./services/dbservices.js");
const { runInContext } = require('vm');
const organizer = require('../Lab9/models/organizer.js');

db.connect()
.then(function(response){
    console.log(response);
})
.catch(function(error){
    console.log(error.message);
});
//authenticationCheck
function authenticationCheck(req, res, next){
    let token = req.query.token;
    if(!token){
        res.status(401).json({"message": "No Tokens are provided"});
    }
    else{
        db.checkToken(token)
        .then(function(response){
        if(response){
            res.locals.organizerId = response._id;
            next();
        }
        else{
            res.status(401).json({"Message": "Invalid Token Provided"})
        }
    })
    .catch(function(error){
        res.status(500).json({"message": error.message})
    })
    }
}




//Login and Logout, create account

router.post('/api/createaccount', function(req,res){
    let data = req.body;
    db.Create(data.name, data.password, data.email, data.country, data.accounttype)
    .then(function(response){
        res.status(200).json(response);
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
});

router.post('/api/user/login', function(req, res){
    let data = req.body;
    db.getUser(data.username, data.password)
    .then(function(response){
        if(!response){
            res.status(401).json({"Message": "Login unsuccessful"})
        }
        else{
            let StrToHsh = response.username + Date.now();
            let Token = crypto.createHash('md5').update(StrToHsh).digest('hex');
            db.updateToken(response._id, Token)
            .then(function(response){
                res.status(200).json({"Message": "Login Successful", 'token': Token});
            })
            .catch(function(error){
                res.status(500).json({"Message": error.message});
            })
        }
    })
    .catch(function(error){
        res.status(500).json({"Message": error.message})
    })
})

router.get('/api/user/logout',authenticationCheck);

router.get('/api/user/logout', function(req, res){
    let id = res.locals.organizerId;
    db.removeToken(id)
    .then(function(response){
        res.status(200).json({'message': 'Logout Successful'})
    })
    .catch(function(error){
        res.status(500).json({'message': error.message})
    })
})


router.post('/api/concerts',authenticationCheck);
router.post('/api/concerts', function(req,res){
    let data = req.body;
    let organizerId = res.locals.organizerId;

    db.addConcert(data.name, data.description, data.TicketNumber, data.Venue, data.Date, data.Time, data.Price, organizerId)
    .then(function(response){
        res.status(200).json({'message':response});
    }).catch(function(error){
        res.status(500).json({'message':error.message});
    });
})

//get all concert

router.get('/api/concerts',function(req,res) {
    db.getAllConcerts()
    .then(function(response){
        res.status(200).json(response);
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
})

//get concert by name
router.get('/api/concerts/name/:value',function(req,res) {
    let value = req.params.value;
    db.getconcertsByName({ concertname: RegExp(value,'i') })
    .then(function(response){
        res.status(200).json(response);
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
})

//booking
router.post('/api/user/bookings',authenticationCheck);
router.post('/api/user/bookings', function(req,res){
    let data = req.body
    let id = res.locals.organizerId;
    db.BookingTicket(id, data.concert)
    .then(function(response){
        res.status(200).json({'message':response});
    }).catch(function(error){
        res.status(500).json({'message':error.message});
    });
})

//seat selection
router.post('/api/user/bookings/seatselection',authenticationCheck);
router.post('/api/user/bookings/seatselection', function(req,res){
    let data =  req.body
    db.seatSelection(data.bookingid, data.seatid)
    .then(function(response){
        res.status(200).json({'message':response});
    }).catch(function(error){
    res.status(500).json({'message':error.message});
    })
})

// payment
router.post('/api/user/payment',authenticationCheck);
router.post("/api/user/payment", async (req, res) => {
    try {
        let userid = req.body;
        let Object = await db.PaymentConfirm(userid.id);
        const result = await sendEmail(
            Object.email,
            "Booking Confirmation",
            `Your bookings have been confirmed! Total Payment amount is $${Object.price}`
        );

        if (result) {
            return res.status(200).json({
                message: "Confirmation email sent successfully"
            });
        }

        res.status(500).json({
            message: "Failed to send email"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});


//Check History
router.post('/api/:user/history',authenticationCheck);
router.get('/api/:user/history', function(req, res){
    let uid = req.params.user;
    db.getPaymentHistory(uid)
    .then(function(response){
        res.status(200).json(response);
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
});

// Update Concert
router.put('/api/concert/:modify',authenticationCheck);
router.put('/api/concert/:modify', function(req, res){
    let data = req.body;
    let concertid = req.params.modify;
    let OrganizerId = res.locals.organizerId;

    db.modifyEvent(concertid, 
        {
        concertname: data.name, 
        concertdescription: data.description, 
        Ticketsleft: data.Ticketsleft, 
        DateTime:{
            date: data.Date,
            time: data.Time,
        },
        Venue: data.Venue,
        Price: data.Price
        },
        OrganizerId)
    .then(function(response){
        res.status(200).json(response);
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
})

//delete concert
router.delete('/api/concert/:delete',authenticationCheck);
router.delete('/api/concert/:delete', function(req, res){
    let concertid = req.params.delete;
    let OrganizerId = res.locals.organizerId;

    db.DeleteConcert(concertid, OrganizerId)
    .then(function(response){
        res.status(200).json(response);
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
})



//Run EveryMinute
cron.schedule('* * * * *', () => {
    console.log('Calculaing Ticket Price');
    db.CheckTicket();
});


module.exports = router;
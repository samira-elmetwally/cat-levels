const myModel = require('./models/userSchema');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const express = require('express');
require('dotenv').config();
const app = express();
const port = 1234;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.set('view engine', 'ejs')

//connect with database
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(port, 'localhost', () => {
            console.log('connected with database');
            console.log(`http://localhost:${port}`);
        })
    })
    .catch((err) => {
        throw err;
    });



app.get('/', async (req, res) => {
    const { search } = req.query;
    let filter = {};

    if (search) {
        filter = {
            $or: [
                { firstName: { $regex: search, $options: 'i' } },
                { lastName: { $regex: search, $options: 'i' } },
            ]
        };
    }

    const users = await myModel.find(filter);
    res.render('user_dash', { users, search: search || '' });
});



app.get('/add_user', (req, res) => {
    res.render('add_user')
});
app.post('/', async (req, res) => {
    const newUser = new myModel(req.body);
    await newUser.save();
    res.redirect('/');
})




app.get('/delete/:userID', async (req, res) => {
    console.log(req.params.userID);
    const id = req.params.userID;
    await myModel.findByIdAndDelete(id);
    res.redirect('/');
});



app.get('/edit_user/:userID', async (req, res) => {
    const id = req.params.userID;
    const user = await myModel.findById(id);
    res.render('edit', { user });


});

app.put('/edit/:userID', async (req, res) => {
    const id = req.params.userID;

    await myModel.findByIdAndUpdate(id, req.body);
    res.redirect('/');
})


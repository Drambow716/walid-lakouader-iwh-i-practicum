require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// * Please DO NOT INCLUDE the private app access token in your repo. Don't do this practicum in your normal account.
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;
const CUSTOM_OBJECT_TYPE = '2-274519071';
const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

// Route 1: homepage listing all records of the Plants custom object
app.get('/', async (req, res) => {
    const url = `https://api.hubapi.com/crm/v3/objects/${CUSTOM_OBJECT_TYPE}?properties=name,species,light_requirements&limit=100`;
    try {
        const resp = await axios.get(url, { headers });
        const data = resp.data.results;
        res.render('homepage', { title: 'Plants | HubSpot APIs', data });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error fetching custom object records.');
    }
});

// Route 2: render the form for creating a new custom object record
app.get('/update-cobj', (req, res) => {
    res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });
});

// Route 3: create a new custom object record from the submitted form
app.post('/update-cobj', async (req, res) => {
    const newRecord = {
        properties: {
            name: req.body.name,
            species: req.body.species,
            light_requirements: req.body.light_requirements
        }
    };

    try {
        await axios.post(`https://api.hubapi.com/crm/v3/objects/${CUSTOM_OBJECT_TYPE}`, newRecord, { headers });
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error creating custom object record.');
    }
});

// * Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));

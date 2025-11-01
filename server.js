const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let contacts = JSON.parse(fs.readFileSync('data.json', 'utf-8'));

app.get('/contacts', (req, res) => {
    res.json(contacts);
});

app.post('/contacts', (req, res) => {
    const newContact = req.body;
    contacts.push(newContact);
    fs.writeFileSync('data.json', JSON.stringify(contacts, null, 2));
    res.json({ message: "Contact added" });
});

app.delete('/contacts/:index', (req, res) => {
    const idx = parseInt(req.params.index);
    contacts.splice(idx, 1);
    fs.writeFileSync('data.json', JSON.stringify(contacts, null, 2));
    res.json({ message: "Contact deleted" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

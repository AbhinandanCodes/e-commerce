const bcrypt = require('bcryptjs');

const db = require('../data/database');

class User{
    constructor(email,password,fullName,street,postal,city){
        this.email = email;
        this.password = password;
        this.name = fullName;
        this.address={
            street:street,
            postal:postal,
            city:city
        };
    }

    async signup(){
        const hashedpassword = await bcrypt.hash(this.password,12)
        await db.getDb().collection('users').insertOne({
            email:this.email,
            password:hashedpassword,
            name:this.name,
            address:this.address
        });
    }
}

module.exports = User;